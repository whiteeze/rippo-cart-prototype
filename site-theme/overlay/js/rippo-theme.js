/* RIPPO theme interactions — safe overlays for current CMS */
(function () {
  "use strict";

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  function initStickyHeader() {
    var header = qs(".header.header--v3, header.header");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initCatalogOffcanvas() {
    var wrap = qs(".header__catalog");
    var openBtn = qs('[data-open-catalog], .header__catalog-btn', wrap || document);
    var panel = qs(".header__catalog-offcanvas", wrap || document);
    if (!wrap || !openBtn || !panel) return;

    var closeTimer = null;
    var close = function () {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      wrap.classList.remove("is-open");
      panel.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
    };
    var open = function () {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      wrap.classList.add("is-open");
      panel.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
    };

    openBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (wrap.classList.contains("is-open")) close();
      else open();
    });

    wrap.addEventListener("mouseenter", function () {
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) open();
    });
    wrap.addEventListener("mouseleave", function () {
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      closeTimer = setTimeout(close, 120);
    });

    document.addEventListener("click", function (e) {
      if (!wrap.contains(e.target)) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  function initFaq() {
    qsa(".rp-faq__item").forEach(function (item) {
      var btn = qs(".rp-faq__q", item);
      if (!btn) return;
      btn.addEventListener("click", function () {
        var open = item.classList.contains("is-open");
        qsa(".rp-faq__item.is-open").forEach(function (x) { x.classList.remove("is-open"); });
        if (!open) item.classList.add("is-open");
      });
    });
  }

  function initCompare() {
    qsa(".rp-compare").forEach(function (root) {
      var before = qs(".rp-compare__before", root);
      var handle = qs(".rp-compare__handle", root);
      if (!before || !handle) return;
      var dragging = false;

      function setPos(clientX) {
        var rect = root.getBoundingClientRect();
        var x = Math.min(Math.max(clientX - rect.left, 24), rect.width - 24);
        var pct = (x / rect.width) * 100;
        before.style.width = pct + "%";
        handle.style.left = pct + "%";
      }

      function start(e) {
        dragging = true;
        root.classList.add("is-dragging");
        var point = e.touches ? e.touches[0] : e;
        setPos(point.clientX);
      }
      function move(e) {
        if (!dragging) return;
        var point = e.touches ? e.touches[0] : e;
        setPos(point.clientX);
      }
      function end() {
        dragging = false;
        root.classList.remove("is-dragging");
      }

      root.addEventListener("mousedown", start);
      root.addEventListener("touchstart", start, { passive: true });
      window.addEventListener("mousemove", move);
      window.addEventListener("touchmove", move, { passive: true });
      window.addEventListener("mouseup", end);
      window.addEventListener("touchend", end);
    });
  }

  function initReveal() {
    var nodes = qsa(".rp-reveal");
    if (!nodes.length || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  function initBrandSearch() {
    // Catalog page has its own letter/search browser
    if (qs("[data-brand-browser]")) return;
    var input = qs("[data-brand-search]");
    if (!input) return;
    var items = qsa("[data-brand-item]");
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      items.forEach(function (item) {
        var name = (item.getAttribute("data-brand-item") || item.textContent || "").toLowerCase();
        item.style.display = !q || name.indexOf(q) !== -1 ? "" : "none";
      });
      qsa("[data-brand-letter]").forEach(function (letter) {
        var next = letter.nextElementSibling;
        var visible = false;
        while (next && !next.hasAttribute("data-brand-letter")) {
          if (next.hasAttribute("data-brand-item") && next.style.display !== "none") visible = true;
          next = next.nextElementSibling;
        }
        letter.style.display = visible || !q ? "" : "none";
      });
    });
  }

  function initPdpOptions() {
    qsa(".rp-options").forEach(function (group) {
      group.addEventListener("click", function (e) {
        var opt = e.target.closest(".rp-option");
        if (!opt) return;
        qsa(".rp-option", group).forEach(function (x) { x.classList.remove("is-active"); });
        opt.classList.add("is-active");
        var price = opt.getAttribute("data-price");
        var priceNode = qs("[data-pdp-price]");
        if (price && priceNode) priceNode.textContent = price;
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initStickyHeader();
    initCatalogOffcanvas();
    initFaq();
    initCompare();
    initReveal();
    initBrandSearch();
    initPdpOptions();
  });
})();

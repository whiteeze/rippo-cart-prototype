/* Shared cart for site-theme preview pages */
(function () {
  var KEY = "rippo_preview_cart_v1";
  var drawerMounted = false;

  function money(n) {
    return Math.round(Number(n) || 0).toLocaleString("ru-RU") + " ₽";
  }

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  function write(items) {
    localStorage.setItem(KEY, JSON.stringify(items || []));
    syncHeader();
    renderDrawer();
    try {
      window.dispatchEvent(new CustomEvent("rippo-cart-change"));
    } catch (e) {}
  }

  function lineKey(item) {
    return [item.sku || "", item.mm || "", item.mark || "", item.model || "", item.title || ""].join("|");
  }

  function totals(items) {
    var list = items || read();
    var qty = 0;
    var sum = 0;
    list.forEach(function (it) {
      var q = Math.max(1, Number(it.qty) || 1);
      qty += q;
      sum += (Number(it.price) || 0) * q;
    });
    return { qty: qty, sum: sum, count: list.length };
  }

  function addMany(incoming, opts) {
    var items = read();
    (incoming || []).forEach(function (raw) {
      if (!raw) return;
      var item = {
        key: raw.key || lineKey(raw),
        sku: raw.sku || "",
        title: raw.title || "Проставка RIPPO",
        photo: raw.photo || "assets/rippo-prostavka-photo.png?v=5",
        mm: Number(raw.mm) || 0,
        price: Number(raw.price) || 0,
        qty: Math.max(1, Number(raw.qty) || 1),
        mark: raw.mark || "",
        model: raw.model || "",
        generation: raw.generation || "",
        modification: raw.modification || "",
        car: raw.car || [raw.mark, raw.model].filter(Boolean).join(" ")
      };
      var found = null;
      for (var i = 0; i < items.length; i++) {
        if (items[i].key === item.key) {
          found = items[i];
          break;
        }
      }
      if (found) found.qty = Math.max(1, Number(found.qty) || 1) + item.qty;
      else items.push(item);
    });
    write(items);
    if (!opts || opts.open !== false) openDrawer();
    return items;
  }

  function setQty(key, qty) {
    var items = read();
    var next = [];
    items.forEach(function (it) {
      if (it.key !== key) {
        next.push(it);
        return;
      }
      var q = Number(qty);
      if (q > 0) {
        it.qty = q;
        next.push(it);
      }
    });
    write(next);
    return next;
  }

  function remove(key) {
    write(read().filter(function (it) { return it.key !== key; }));
  }

  function clear() {
    write([]);
  }

  function syncHeader() {
    var t = totals();
    document.querySelectorAll(".header__cart-price, .apdPriceJs").forEach(function (el) {
      el.textContent = money(t.sum);
    });
    document.querySelectorAll(".header__cart-total mark").forEach(function (el) {
      if (el.childNodes.length === 1 && el.textContent.indexOf("Корзина") !== -1) {
        el.textContent = "Корзина";
      }
    });
    document.querySelectorAll(".header__cart-btn, a[aria-label='Корзина'], .rp-tabbar__item[href*='cart']").forEach(function (el) {
      if (t.qty > 0) el.setAttribute("data-cart-qty", String(t.qty));
      else el.removeAttribute("data-cart-qty");
    });
    document.querySelectorAll(".rp-tabbar__cart-badge").forEach(function (el) {
      if (t.qty > 0) {
        el.hidden = false;
        el.textContent = String(t.qty);
      } else {
        el.hidden = true;
        el.textContent = "0";
      }
    });
  }

  function isOpen() {
    return document.documentElement.classList.contains("is-cart-open");
  }

  function openDrawer() {
    ensureDrawer();
    renderDrawer();
    document.documentElement.classList.add("is-cart-open");
  }

  function closeDrawer() {
    document.documentElement.classList.remove("is-cart-open");
  }

  function renderDrawer() {
    ensureDrawer();
    var root = document.getElementById("rp-cart-drawer");
    if (!root) return;
    var body = root.querySelector("[data-cart-body]");
    var foot = root.querySelector("[data-cart-foot]");
    var clearBtn = root.querySelector("[data-cart-clear]");
    var items = read();
    var t = totals(items);

    if (clearBtn) clearBtn.hidden = items.length === 0;

    if (!items.length) {
      body.innerHTML =
        '<div class="rp-cart-drawer__empty">' +
          "<p>Ваша корзина пуста</p>" +
          '<a class="ui-btn ui-btn--primary" href="catalog.html">Перейти в каталог</a>' +
        "</div>";
      foot.hidden = true;
      return;
    }

    foot.hidden = false;
    foot.querySelector("[data-cart-sum]").textContent = money(t.sum);
    foot.querySelector("[data-cart-qty]").textContent = t.qty + " компл.";

    body.innerHTML = items.map(function (it) {
      var meta = [];
      if (it.mm) meta.push(it.mm + " мм");
      if (it.car) meta.push(it.car);
      if (it.sku) meta.push("Арт. " + it.sku);
      return (
        '<article class="rp-cart-drawer__item" data-key="' + it.key + '">' +
          '<button type="button" class="rp-cart-drawer__remove" data-remove="' + it.key + '" aria-label="Удалить">×</button>' +
          '<div class="rp-cart-drawer__thumb"><img src="' + it.photo + '" alt=""></div>' +
          '<div class="rp-cart-drawer__info">' +
            "<strong>" + it.title + "</strong>" +
            '<span class="rp-cart-drawer__meta">' + meta.join(" · ") + "</span>" +
            '<div class="rp-cart-drawer__row">' +
              '<div class="rp-cart-drawer__qty">' +
                '<button type="button" data-qty-delta="-1" data-key="' + it.key + '" aria-label="Меньше">−</button>' +
                '<input type="text" inputmode="numeric" value="' + it.qty + '" data-qty-input="' + it.key + '" aria-label="Количество">' +
                '<button type="button" data-qty-delta="1" data-key="' + it.key + '" aria-label="Больше">+</button>' +
              "</div>" +
              '<div class="rp-cart-drawer__price">' + money(it.price * it.qty) + "</div>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function ensureDrawer() {
    if (drawerMounted && document.getElementById("rp-cart-drawer")) return;
    drawerMounted = true;

    var wrap = document.createElement("div");
    wrap.id = "rp-cart-drawer";
    wrap.className = "rp-cart-drawer";
    wrap.innerHTML =
      '<div class="rp-cart-drawer__overlay" data-cart-close></div>' +
      '<aside class="rp-cart-drawer__panel" role="dialog" aria-modal="true" aria-label="Корзина">' +
        '<div class="rp-cart-drawer__scroll">' +
          '<button type="button" class="rp-cart-drawer__close" data-cart-close aria-label="Закрыть">×</button>' +
          '<div class="rp-cart-drawer__head">' +
            '<span class="rp-cart-drawer__title">Корзина</span>' +
            '<button type="button" class="rp-cart-drawer__clear" data-cart-clear>Очистить</button>' +
          "</div>" +
          '<div class="rp-cart-drawer__body" data-cart-body></div>' +
          '<div class="rp-cart-drawer__foot" data-cart-foot hidden>' +
            '<div class="rp-cart-drawer__total">' +
              "<span>Итого <small data-cart-qty></small></span>" +
              "<strong data-cart-sum>0 ₽</strong>" +
            "</div>" +
            '<a class="ui-btn ui-btn--primary ui-btn--fullwidth" href="checkout.html">Оформить заказ</a>' +
            '<a class="ui-btn ui-btn--secondary ui-btn--fullwidth" href="cart.html">Открыть корзину</a>' +
          "</div>" +
        "</div>" +
      "</aside>";
    document.body.appendChild(wrap);

    wrap.addEventListener("click", function (e) {
      if (e.target.closest("[data-cart-close]")) {
        closeDrawer();
        return;
      }
      if (e.target.closest("[data-cart-clear]")) {
        clear();
        return;
      }
      var rem = e.target.closest("[data-remove]");
      if (rem) {
        remove(rem.getAttribute("data-remove"));
        return;
      }
      var deltaBtn = e.target.closest("[data-qty-delta]");
      if (deltaBtn) {
        var key = deltaBtn.getAttribute("data-key");
        var items = read();
        var item = null;
        for (var i = 0; i < items.length; i++) {
          if (items[i].key === key) { item = items[i]; break; }
        }
        if (!item) return;
        setQty(key, Math.max(0, Number(item.qty) + Number(deltaBtn.getAttribute("data-qty-delta"))));
      }
    });

    wrap.addEventListener("change", function (e) {
      var input = e.target.closest("[data-qty-input]");
      if (!input) return;
      var q = parseInt(input.value, 10);
      if (!q || q < 1) q = 1;
      setQty(input.getAttribute("data-qty-input"), q);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) closeDrawer();
    });

    document.addEventListener("click", function (e) {
      var trigger = e.target.closest(".header__cart-btn, .rp-tabbar__item[href*='cart'], a[aria-label='Корзина'], [data-open-cart]");
      if (!trigger) return;
      if (trigger.getAttribute("href") === "checkout.html") return;
      e.preventDefault();
      openDrawer();
    });
  }

  window.RIPPO_CART = {
    money: money,
    read: read,
    write: write,
    totals: totals,
    addMany: addMany,
    setQty: setQty,
    remove: remove,
    clear: clear,
    syncHeader: syncHeader,
    lineKey: lineKey,
    open: openDrawer,
    close: closeDrawer,
    render: renderDrawer
  };

  function boot() {
    ensureDrawer();
    syncHeader();
    renderDrawer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

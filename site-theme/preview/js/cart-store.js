/* Shared cart for site-theme preview pages */
(function () {
  var KEY = "rippo_preview_cart_v1";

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

  function addMany(incoming) {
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
    lineKey: lineKey
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncHeader);
  } else {
    syncHeader();
  }
})();

/* Shared cart for site-theme preview pages — rippo.ru-style totals + sale */
(function () {
  var KEY = "rippo_preview_cart_v2";
  var drawerMounted = false;

  function money(n) {
    return Math.round(Number(n) || 0).toLocaleString("ru-RU") + " ₽";
  }

  function moneyMinus(n) {
    return "− " + money(n);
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

  function lineOld(it) {
    var price = Number(it.price) || 0;
    var old = Number(it.oldPrice) || 0;
    return old > price ? old : price;
  }

  function lineSave(it) {
    return Math.max(0, lineOld(it) - (Number(it.price) || 0));
  }

  function totals(items) {
    var list = items || read();
    var qty = 0;
    var sum = 0;
    var oldSum = 0;
    list.forEach(function (it) {
      var q = Math.max(1, Number(it.qty) || 1);
      var price = Number(it.price) || 0;
      qty += q;
      sum += price * q;
      oldSum += lineOld(it) * q;
    });
    var discount = Math.max(0, oldSum - sum);
    return {
      qty: qty,
      sum: sum,
      oldSum: oldSum,
      discount: discount,
      count: list.length
    };
  }

  function priceBlock(it, opts) {
    opts = opts || {};
    var q = Math.max(1, Number(it.qty) || 1);
    var price = Number(it.price) || 0;
    var old = Number(it.oldPrice) || 0;
    var onSale = old > price;
    var line = price * q;
    var lineOldTotal = onSale ? old * q : line;
    var unitHtml = onSale
      ? ('<del class="rp-cart-price__old">' + money(old) + '</del> ' + money(price) + ' / комплект')
      : (money(price) + ' / комплект');
    var sumHtml = onSale
      ? ('<del class="rp-cart-price__old">' + money(lineOldTotal) + '</del><strong class="rp-cart-price__now">' + money(line) + '</strong>')
      : ('<strong class="rp-cart-price__now">' + money(line) + '</strong>');
    if (opts.compact) {
      return (
        '<div class="rp-cart-price rp-cart-price--compact">' +
          sumHtml +
          (opts.unit !== false ? ('<small>' + unitHtml + '</small>') : '') +
        '</div>'
      );
    }
    return (
      '<div class="rp-cart-price">' +
        sumHtml +
        '<span class="rp-cart-price__unit">' + unitHtml + '</span>' +
      '</div>'
    );
  }

  function addMany(incoming, opts) {
    var items = read();
    (incoming || []).forEach(function (raw) {
      if (!raw) return;
      var price = Number(raw.price) || 0;
      var oldPrice = Number(raw.oldPrice) || 0;
      if (oldPrice <= price) oldPrice = 0;
      var item = {
        key: raw.key || lineKey(raw),
        sku: raw.sku || "",
        title: raw.title || "Проставка RIPPO",
        photo: raw.photo || "assets/rippo-prostavka-photo.png?v=5",
        mm: Number(raw.mm) || 0,
        price: price,
        oldPrice: oldPrice,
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
      if (found) {
        found.qty = Math.max(1, Number(found.qty) || 1) + item.qty;
        found.price = item.price;
        found.oldPrice = item.oldPrice;
        found.photo = item.photo || found.photo;
        found.title = item.title || found.title;
      } else {
        items.push(item);
      }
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
          '<p class="rp-cart-drawer__empty-hint">Подберите проставки для своего автомобиля.</p>' +
          '<a class="ui-btn ui-btn--primary" href="catalog.html">Перейти в каталог</a>' +
        "</div>";
      foot.hidden = true;
      return;
    }

    foot.hidden = false;
    foot.querySelector("[data-cart-goods]").textContent = money(t.oldSum);
    foot.querySelector("[data-cart-sum]").textContent = money(t.sum);
    foot.querySelector("[data-cart-qty]").textContent = t.qty + " компл.";
    var discRow = foot.querySelector("[data-cart-discount-row]");
    var discEl = foot.querySelector("[data-cart-discount]");
    if (discRow && discEl) {
      discRow.hidden = t.discount <= 0;
      discEl.textContent = moneyMinus(t.discount);
    }
    var saveNote = foot.querySelector("[data-cart-save]");
    if (saveNote) {
      saveNote.hidden = t.discount <= 0;
      saveNote.textContent = "Вы экономите " + money(t.discount);
    }

    body.innerHTML = items.map(function (it) {
      var meta = [];
      if (it.mm) meta.push("Высота: " + it.mm + " мм");
      if (it.car) meta.push(it.car);
      return (
        '<article class="rp-cart-drawer__item" data-key="' + it.key + '">' +
          '<button type="button" class="rp-cart-drawer__remove" data-remove="' + it.key + '" aria-label="Удалить">×</button>' +
          '<div class="rp-cart-drawer__thumb"><img src="' + it.photo + '" alt=""></div>' +
          '<div class="rp-cart-drawer__info">' +
            (it.sku ? '<span class="rp-cart-drawer__sku">Артикул: ' + it.sku + "</span>" : "") +
            "<strong>" + it.title + "</strong>" +
            '<span class="rp-cart-drawer__meta">' + meta.join(" · ") + "</span>" +
            '<div class="rp-cart-drawer__row">' +
              '<div class="rp-cart-drawer__qty">' +
                '<button type="button" data-qty-delta="-1" data-key="' + it.key + '" aria-label="Меньше">−</button>' +
                '<input type="text" inputmode="numeric" value="' + it.qty + '" data-qty-input="' + it.key + '" aria-label="Количество">' +
                '<button type="button" data-qty-delta="1" data-key="' + it.key + '" aria-label="Больше">+</button>' +
              "</div>" +
              priceBlock(it, { compact: true }) +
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
            '<div class="rp-cart-drawer__cost">' +
              '<span class="rp-cart-drawer__cost-title">Стоимость</span>' +
              '<table class="rp-cart-drawer__table">' +
                "<tbody>" +
                  '<tr><td>Сумма <small data-cart-qty></small></td><td class="rp-cart-drawer__num" data-cart-goods>0 ₽</td></tr>' +
                  '<tr data-cart-discount-row hidden><td>Скидка</td><td class="rp-cart-drawer__num rp-cart-drawer__num--sale" data-cart-discount>− 0 ₽</td></tr>' +
                "</tbody>" +
                "<tfoot>" +
                  '<tr><td>Итого</td><td class="rp-cart-drawer__num rp-cart-drawer__num--total" data-cart-sum>0 ₽</td></tr>' +
                "</tfoot>" +
              "</table>" +
              '<p class="rp-cart-drawer__save" data-cart-save hidden></p>' +
            "</div>" +
            '<a class="ui-btn ui-btn--primary ui-btn--fullwidth" href="checkout.html">Оформление заказа</a>' +
            '<div class="rp-cart-drawer__quick">' +
              '<button type="button" class="ui-btn ui-btn--secondary ui-btn--fullwidth" data-cart-quick>Быстрый заказ</button>' +
              '<button type="button" class="ui-btn ui-btn--ghost ui-btn--fullwidth" data-cart-close>Продолжить покупки</button>' +
              '<p class="rp-cart-drawer__quick-hint">Наш менеджер перезвонит вам и оформит заказ за вас</p>' +
            "</div>" +
            '<a class="rp-cart-drawer__full" href="cart.html">Открыть корзину</a>' +
          "</div>" +
        "</div>" +
      "</aside>" +
      '<div class="rp-cart-quick" id="rp-cart-quick" hidden>' +
        '<div class="rp-cart-quick__overlay" data-quick-close></div>' +
        '<form class="rp-cart-quick__panel" data-quick-form>' +
          '<button type="button" class="rp-cart-quick__close" data-quick-close aria-label="Закрыть">×</button>' +
          "<h3>Быстрый заказ</h3>" +
          "<p>Оставьте телефон — менеджер перезвонит и оформит заказ.</p>" +
          '<label>Имя<input name="name" required placeholder="Как к вам обращаться"></label>' +
          '<label>Телефон<input name="phone" required type="tel" placeholder="+7"></label>' +
          '<button class="ui-btn ui-btn--primary ui-btn--fullwidth" type="submit">Жду звонка</button>' +
          '<p class="rp-cart-quick__ok" data-quick-ok hidden>Заявка принята. Мы скоро перезвоним.</p>' +
        "</form>" +
      "</div>";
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
      if (e.target.closest("[data-cart-quick]")) {
        var q = document.getElementById("rp-cart-quick");
        if (q) {
          q.hidden = false;
          var ok = q.querySelector("[data-quick-ok]");
          var form = q.querySelector("[data-quick-form]");
          if (ok) ok.hidden = true;
          if (form) form.querySelectorAll("input").forEach(function (inp) { inp.disabled = false; });
        }
        return;
      }
      if (e.target.closest("[data-quick-close]")) {
        var qq = document.getElementById("rp-cart-quick");
        if (qq) qq.hidden = true;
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

    wrap.addEventListener("submit", function (e) {
      var form = e.target.closest("[data-quick-form]");
      if (!form) return;
      e.preventDefault();
      var ok = form.querySelector("[data-quick-ok]");
      if (ok) ok.hidden = false;
      form.querySelectorAll("input,button[type='submit']").forEach(function (el) {
        if (el.type === "submit") el.disabled = true;
        else el.disabled = true;
      });
      setTimeout(function () {
        var qq = document.getElementById("rp-cart-quick");
        if (qq) qq.hidden = true;
        closeDrawer();
      }, 1600);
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
    moneyMinus: moneyMinus,
    read: read,
    write: write,
    totals: totals,
    addMany: addMany,
    setQty: setQty,
    remove: remove,
    clear: clear,
    syncHeader: syncHeader,
    lineKey: lineKey,
    priceBlock: priceBlock,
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

/* Shared shell injector for preview pages */
(function () {
  var LOGO = "assets/rippo-logo-hd.png";

  function headerHTML() {
    return [
      '<header class="header header--v3">',
      '  <div class="container-fluid">',
      '    <div class="header__mobile">',
      '      <div class="header-mobole-row-01">',
      '        <a class="header__logo" href="index.html"><img src="' + LOGO + '" alt="RIPPO"></a>',
      '        <span class="rp-made-in rp-made-in--mobile">Российское производство</span>',
      '      </div>',
      '      <div class="header-mobole-row-02">',
      '        <div class="rp-mobile-phones">',
      '          <a class="header-mobile-phone" href="tel:+79391136236">+7 (939) 113-62-36</a>',
      '          <a class="header-mobile-phone" href="tel:+79391136223">+7 (939) 113-62-23</a>',
      '        </div>',
      '        <p class="working text-center">Ежедневно с 8:00 до 21:00 МСК</p>',
      '        <button class="ui-btn ui-btn--call ui-btn--fullwidth" type="button">',
      '          <svg class="icon-call" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"/></svg>',
      '          <span>Заказать звонок</span>',
      '        </button>',
      '      </div>',
      '    </div>',
      '    <div class="header__desktop">',
      '      <div class="header__row header__row--02">',
      '        <a class="header__logo" href="index.html"><img src="' + LOGO + '" alt="RIPPO"></a>',
      '        <span class="rp-made-in">Российское производство</span>',
      '        <div class="header__call">',
      '          <div class="bg-site_yellow rounded-full p-2" aria-hidden="true">',
      '            <svg fill="none" height="22" stroke-width="1.5" viewBox="0 0 24 24" width="22" xmlns="http://www.w3.org/2000/svg"><path d="M18.1182 14.702L14 15.5C11.2183 14.1038 9.5 12.5 8.5 10L9.26995 5.8699L7.81452 2L4.0636 2C2.93605 2 2.04814 2.93178 2.21654 4.04668C2.63695 6.83 3.87653 11.8765 7.5 15.5C11.3052 19.3052 16.7857 20.9564 19.802 21.6127C20.9668 21.8662 22 20.9575 22 19.7655L22 16.1812L18.1182 14.702Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      '          </div>',
      '          <div class="header-call-block">',
      '            <a class="header__call-link" href="tel:+79391136236">+7 (939) 113-62-36</a>',
      '            <a class="header__call-link" href="tel:+79391136223">+7 (939) 113-62-23</a>',
      '          </div>',
      '        </div>',
      '        <div class="header__group header__group--acc_action_cart">',
      '          <button class="ui-btn ui-btn--call hf92j3dks8-btn1 pc1" type="button">',
      '            <svg class="icon-call" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"/></svg>',
      '            <span>Заказать звонок</span>',
      '          </button>',
      '          <p class="text-color-black text-sm">Ежедневно с 8:00 до 21:00 МСК</p>',
      '        </div>',
      '      </div>',
      '      <div class="header__row header__row--03">',
      '        <div class="header__catalog header__catalog--fullwidth">',
      '          <button class="header__catalog-btn" type="button" data-open-catalog="1" aria-expanded="false" aria-controls="rp-catalog-menu">',
      '            <svg class="icon-catalog" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      '            <span>Каталоги</span>',
      '          </button>',
      '          <div class="header__catalog-offcanvas" id="rp-catalog-menu" aria-hidden="true">',
      '            <div class="header__catalog-aside">',
      '              <ul class="header__catalog-menu">',
      '                <li><a class="header__catalog-link" href="catalog.html"><span class="header__catalog-link-text">Каталог проставок</span></a></li>',
      '                <li><a class="header__catalog-link" href="text.html"><span class="header__catalog-link-text">Клиренс (дорожный просвет) автомобилей</span></a></li>',
      '                <li><a class="header__catalog-link" href="contacts.html"><span class="header__catalog-link-text">Консультация специалиста</span></a></li>',
      '                <li><a class="header__catalog-link" href="about.html"><span class="header__catalog-link-text">Сотрудничество</span></a></li>',
      '              </ul>',
      '            </div>',
      '          </div>',
      '        </div>',
      '        <div class="header__tags"><ul class="header__tags-menu">',
      '          <li><a class="header__tags-btn" href="about.html">О компании</a></li>',
      '          <li><a class="header__tags-btn" href="reviews.html">Отзывы</a></li>',
      '          <li><a class="header__tags-btn" href="delivery.html">Оплата и доставка</a></li>',
      '          <li><a class="header__tags-btn" href="contacts.html">Контакты</a></li>',
      '          <li><a class="header__tags-btn header__tags-btn--accent" href="faq.html">Зачем ставить проставки</a></li>',
      '          <li><a class="header__tags-btn" href="install.html">Установка</a></li>',
      '        </ul></div>',
      '        <div class="header-block-acc-cart">',
      '          <div class="header__acc">',
      '            <a class="header__acc-btn" href="#" aria-label="Личный кабинет" title="Личный кабинет">',
      '              <svg class="icon-acc" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="12" cy="7.5" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 21v-2a7 7 0 0 1 14 0v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      '            </a>',
      '          </div>',
      '          <div class="header__cart">',
      '            <a class="header__cart-btn" href="cart.html" aria-label="Корзина">',
      '              <svg class="icon-cart" viewBox="0 0 256 256" width="20" height="20" aria-hidden="true" focusable="false"><path d="M184 184H69.8L41.9 30.6A8 8 0 0 0 34.1 24H16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="20"/><circle cx="80" cy="204" r="20" fill="none" stroke="currentColor" stroke-width="20"/><circle cx="184" cy="204" r="20" fill="none" stroke="currentColor" stroke-width="20"/><path d="M62.5 144H188.1a15.9 15.9 0 0 0 15.7-13.1L216 64H48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="20"/></svg>',
      '              <span class="header__cart-total"><mark>Корзина</mark> <span class="header__cart-price">0 ₽</span></span>',
      '            </a>',
      '          </div>',
      '        </div>',
      '      </div>',
      '    </div>',
      '  </div>',
      '</header>',
      '<nav class="rp-tabbar" aria-label="Мобильное меню">',
      '  <a class="rp-tabbar__item" href="index.html">',
      '    <svg class="rp-tabbar__svg" viewBox="0 0 128 128" aria-hidden="true" focusable="false"><path d="M127.12,60.22,115.46,48.56h0L69,2.05a7,7,0,0,0-9.9,0L12.57,48.53h0L.88,60.22a3,3,0,0,0,4.24,4.24l6.57-6.57V121a7,7,0,0,0,7,7H46a7,7,0,0,0,7-7V81a1,1,0,0,1,1-1H74a1,1,0,0,1,1,1v40a7,7,0,0,0,7,7h27.34a7,7,0,0,0,7-7V57.92l6.54,6.54a3,3,0,0,0,4.24-4.24ZM110.34,121a1,1,0,0,1-1,1H82a1,1,0,0,1-1-1V81a7,7,0,0,0-7-7H54a7,7,0,0,0-7,7v40a1,1,0,0,1-1,1H18.69a1,1,0,0,1-1-1V51.9L63.29,6.29a1,1,0,0,1,1.41,0l45.63,45.63Z"/></svg>',
      '    <span class="rp-tabbar__text">Главная</span>',
      '  </a>',
      '  <div class="rp-tabbar__catalog">',
      '    <button class="rp-tabbar__item" type="button" data-open-mobile-menu="1" aria-expanded="false" aria-controls="rp-mobile-menu">',
      '      <svg class="rp-tabbar__svg" viewBox="0 0 52 52" aria-hidden="true" focusable="false"><path d="M50,12.5H2a2,2,0,0,1,0-4H50a2,2,0,0,1,0,4Z"/><path d="M50,28H2a2,2,0,0,1,0-4H50a2,2,0,0,1,0,4Z"/><path d="M50,43.5H2a2,2,0,0,1,0-4H50a2,2,0,0,1,0,4Z"/></svg>',
      '      <span class="rp-tabbar__text">Каталог</span>',
      '    </button>',
      '    <div class="rp-tabbar__popup" id="rp-mobile-menu" hidden>',
      '      <ul class="rp-tabbar__popup-list">',
      '        <li><a href="catalog.html">Каталог проставок</a></li>',
      '        <li><a href="text.html">Клиренс (дорожный просвет) автомобилей</a></li>',
      '        <li><a href="about.html">О компании</a></li>',
      '        <li><a href="delivery.html">Оплата и доставка</a></li>',
      '        <li><a href="install.html">Установка</a></li>',
      '        <li><a href="faq.html">Вопрос - ответ</a></li>',
      '        <li><a href="reviews.html">Отзывы</a></li>',
      '        <li><a href="contacts.html">Контакты</a></li>',
      '        <li><a href="contacts.html">Консультация специалиста</a></li>',
      '      </ul>',
      '    </div>',
      '  </div>',
      '  <a class="rp-tabbar__item rp-tabbar__item--cart" href="cart.html" aria-label="Корзина">',
      '    <svg class="rp-tabbar__svg" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M184 184H69.8L41.9 30.6A8 8 0 0 0 34.1 24H16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="17"/><circle cx="80" cy="204" r="20" fill="none" stroke="currentColor" stroke-width="17"/><circle cx="184" cy="204" r="20" fill="none" stroke="currentColor" stroke-width="17"/><path d="M62.5 144H188.1a15.9 15.9 0 0 0 15.7-13.1L216 64H48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="17"/></svg>',
      '    <span class="rp-tabbar__text">Корзина</span>',
      '    <span class="rp-tabbar__cart-badge" hidden>0</span>',
      '  </a>',
      '  <a class="rp-tabbar__item" href="#" aria-label="Профиль">',
      '    <svg class="rp-tabbar__svg rp-tabbar__svg--acc" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="7.5" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 21v-2a7 7 0 0 1 14 0v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      '    <span class="rp-tabbar__text">Профиль</span>',
      '  </a>',
      '</nav>',
    ].join("\n");
  }

  function footerHTML() {
    return [
      '<footer class="rp-footer site-footer">',
      '  <div class="rp-container">',
      '    <div class="rp-footer__grid">',
      '      <div class="rp-footer__brand">',
      '        <a class="rp-footer__brand-logo" href="index.html" aria-label="RIPPO">',
      '          <img src="' + LOGO + '" alt="RIPPO" width="148" height="65">',
      '        </a>',
      '        <p style="margin:14px 0 0;color:#9a9aa3;font-size:14px;max-width:28ch">Проставки для увеличения клиренса. Гарантия 5 лет. Доставка по России.</p>',
      '      </div>',
      '      <div>',
      '        <div class="rp-footer__title">Информация</div>',
      '        <ul class="rp-footer__list">',
      '          <li><a href="delivery.html">Оплата и доставка</a></li>',
      '          <li><a href="install.html">Установка</a></li>',
      '          <li><a href="text.html">Гарантия и возврат</a></li>',
      '          <li><a href="text.html">Политика данных</a></li>',
      '          <li><a href="text.html">Публичная оферта</a></li>',
      '        </ul>',
      '      </div>',
      '      <div>',
      '        <div class="rp-footer__title">Разделы</div>',
      '        <ul class="rp-footer__list">',
      '          <li><a href="catalog.html">Каталог проставок</a></li>',
      '          <li><a href="about.html">О компании</a></li>',
      '          <li><a href="reviews.html">Отзывы</a></li>',
      '          <li><a href="faq.html">Вопросы — ответы</a></li>',
      '          <li><a href="contacts.html">Контакты</a></li>',
      '        </ul>',
      '      </div>',
      '      <div>',
      '        <div class="rp-footer__title">Связь</div>',
      '        <div class="rp-footer__phones">',
      '          <a href="tel:+79391136236">+7 (939) 113-62-36</a>',
      '          <a href="tel:+79391136223">+7 (939) 113-62-23</a>',
      '        </div>',
      '        <p style="margin:8px 0;color:#9a9aa3;font-size:13px">Ежедневно с 8:00 до 21:00 МСК</p>',
      '        <a href="mailto:rippo230223@gmail.com">rippo230223@gmail.com</a>',
      '        <div style="margin-top:14px"><button class="ui-btn ui-btn--call" type="button"><svg class="icon-call" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"/></svg><span>Обратный звонок</span></button></div>',
      '      </div>',
      '    </div>',
      '    <div class="rp-footer__meta">',
      '      <span>ИП Нехамкин Дмитрий Вячеславович · ИНН 910226323090</span>',
      '      <span>© 2026 Интернет-магазин проставок Rippo.ru</span>',
      '    </div>',
      '  </div>',
      '</footer>'
    ].join("\n");
  }

  function injectMadeInStyles() {
    if (document.getElementById("rp-made-in-style")) return;
    var style = document.createElement("style");
    style.id = "rp-made-in-style";
    style.textContent =
      ".rp-made-in{display:block;flex:1 1 auto;min-width:0;margin:0 16px;text-align:center;" +
      "font-size:15px;font-weight:800;letter-spacing:0.01em;line-height:1.25;color:#111;" +
      "white-space:nowrap;overflow:hidden;text-transform:none}" +
      ".rp-made-in--mobile{display:none;flex:1 1 auto;margin:0 0 0 12px;text-align:left;" +
      "font-size:13px;font-weight:800;line-height:1.2;color:#111;white-space:normal}" +
      "@media (max-width:860px){.header__desktop .rp-made-in{display:none!important}" +
      ".rp-made-in--mobile{display:block!important}}";
    document.head.appendChild(style);
  }

  function stretchMadeIn() {
    var nodes = document.querySelectorAll(".header__desktop .rp-made-in, .header__row--02 .rp-made-in");
    nodes.forEach(function (el) {
      if (!el || (!el.offsetParent && el.getBoundingClientRect().width === 0)) return;
      el.style.letterSpacing = "0px";
      var text = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (!text) return;
      var gapCount = Math.max(text.length - 1, 1);
      var avail = el.clientWidth;
      var probe = document.createElement("span");
      probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font:inherit;letter-spacing:0;text-transform:inherit";
      probe.textContent = text;
      el.appendChild(probe);
      var base = probe.offsetWidth;
      el.removeChild(probe);
      if (!avail || !base) return;
      var spacing = Math.max(0, Math.min(4.5, (avail - base) / gapCount));
      el.style.letterSpacing = spacing.toFixed(2) + "px";
    });
  }

  function bindMobileMenu() {
    var menu = document.getElementById("rp-mobile-menu");
    var btn = document.querySelector("[data-open-mobile-menu]");
    if (!menu || !btn) return;

    function setOpen(open) {
      menu.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      document.documentElement.classList.toggle("rp-menu-open", open);
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(menu.hidden);
    });

    document.addEventListener("click", function (e) {
      if (menu.hidden) return;
      if (menu.contains(e.target) || btn.contains(e.target)) return;
      setOpen(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  function ensureCartStore(done) {
    if (window.RIPPO_CART) {
      done();
      return;
    }
    var s = document.createElement("script");
    s.src = "js/cart-store-v3.js?v=20261205price2";
    s.onload = done;
    s.onerror = done;
    document.head.appendChild(s);
  }

  function mount() {
    injectMadeInStyles();
    var head = document.querySelector("[data-shell-header]");
    var foot = document.querySelector("[data-shell-footer]");
    if (head) head.outerHTML = headerHTML();
    if (foot) foot.outerHTML = footerHTML();
    stretchMadeIn();
    bindMobileMenu();
    ensureCartStore(function () {
      if (window.RIPPO_CART && window.RIPPO_CART.syncHeader) window.RIPPO_CART.syncHeader();
    });
    window.addEventListener("resize", stretchMadeIn);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();

# Подключение темы RIPPO к CMS

Пакет — **CSS/JS-оверлей** поверх текущей темы сайта. URL, каталог и серверная логика не меняются.

## Куда класть файлы

На сервере уже есть каталог вида `/project/local/` и `/project/cart-v2/`.  
Скопируйте:

```
/project/local/css/rippo-theme.css   ← из overlay/css/rippo-theme.css
/project/local/js/rippo-theme.js     ← из overlay/js/rippo-theme.js
/project/local/assets/rippo-logo-hd.png  ← HD-логотип (1600×698, PNG, прозрачный фон)
/project/local/assets/rippo-logo.png     ← web-версия (~708×309)
/project/local/assets/rippo-logo.svg     ← обёртка SVG
```

В шаблоне шапки замените `src` логотипа на `/project/local/assets/rippo-logo-hd.png` (или `.svg`).

Либо отдельную папку:

```
/project/theme-2026/css/rippo-theme.css
/project/theme-2026/js/rippo-theme.js
```

## Порядок подключения

В шаблоне сайта (после `mclib` / `local` CSS и рядом с `cart-v2`):

```html
<link rel="stylesheet" href="/project/local/css/rippo-theme.css?v=20261201" />
<!-- опционально, рядом с cart-v2: -->
<link rel="stylesheet" href="/project/local/css/rippo-theme-cart.css?v=20261201" />
<script defer src="/project/local/js/rippo-theme.js?v=20261201"></script>
```

Файл `rippo-theme-cart.css` — из `overlay/css/rippo-theme-cart.css` (выравнивает кнопки и карточки корзины под новые токены).

Важно: тема должна идти **после** базовых стилей CMS, чтобы перекрыть шапку, кнопки, сетки каталога и карточки.

## Что перекрывается

| Зона | Классы CMS | Эффект |
|------|------------|--------|
| Шапка | `header--v3`, `header__row`, `header__tags-btn`, `header__catalog-btn` | Sticky, жёлтая навигация, спокойные отступы |
| Кнопки | `ui-btn`, `hf92j3dks8-btn1`, `btn-primary` | Единый primary `#fdef39` |
| Каталог марок | `products-categories__grid`, `products-categories__item` | Плитки брендов |
| Карточки / white-card | `.white-card`, helper `.rp-*` | Скругления и тени |
| Футер | `.site-footer` / разметка preview | Тёмный спокойный футер (при совпадении разметки) |

Доп. блоки главной (`rp-hero`, `rp-compare`, `rp-faq`…) — для новых секций в конструкторе/шаблоне главной. Их разметку смотрите в `preview/index.html`.

## Совместимость с корзиной

Тема согласована с `project/cart-v2` и прототипом в `prototype/`:

- те же токены: `#fdef39`, Montserrat / Poppins;
- primary-кнопки жёлтые с чёрным текстом;
- ссылка «Корзина» в preview ведёт на прототип оформления.

Отдельно подключать тему **внутрь** cart-v2 не обязательно, если шапка общая.

## Preview для согласования

Откройте локально:

`site-theme/preview/index.html`

Страницы: главная, каталог, марка, товар, о компании, доставка, установка, FAQ, отзывы, контакты, текстовый шаблон.

## Чеклист приёмки

- [ ] Desktop: шапка sticky, каталог offcanvas, футер
- [ ] Mobile &lt;860: мобильная шапка, hero, сетки в 1 колонку
- [ ] Каталог: поиск марок фильтрует список
- [ ] Карточка: выбор высоты меняет цену, галерея переключается
- [ ] FAQ: аккордеон (один открытый)
- [ ] До/после: перетаскивание ползунка
- [ ] Корзина/checkout визуально не конфликтует с новой шапкой
- [ ] Шрифты подгрузились (Google Fonts или локальные файлы)

## Ограничения

- Не деплоим на прод без вашего доступа и явного ОК.
- Личный кабинет и админка — вне объёма (только витрина и публичные страницы).
- Если у блока на боевом сайте другая DOM-разметка, добавьте точечный селектор в конец `rippo-theme.css`.

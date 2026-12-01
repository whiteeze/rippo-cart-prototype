# RIPPO — тема сайта (редизайн)

Аккуратное обновление витрины [rippo.ru](https://rippo.ru/) под текущую CMS: бренд и структура сохранены, визуал современнее.

## Состав

| Путь | Назначение |
|------|------------|
| `preview/` | Кликабельный HTML для согласования (desktop + mobile) |
| `overlay/css/rippo-theme.css` | Оверлей-стили для CMS |
| `overlay/js/rippo-theme.js` | Sticky header, FAQ, compare, поиск марок |
| `INTEGRATION.md` | Как подключить на сервер |

## Быстрый просмотр

Откройте `preview/index.html` в браузере.

Корзина и оформление: `../prototype/index.html` (уже согласованный поток).

## Дизайн

- Жёлтый акцент `#fdef39`, фон `#f4f4f7`, Montserrat + Poppins
- Hero с брендом RIPPO и одним CTA «Подобрать проставки»
- Чище шапка/футер, каталог марок, карточки товара, инфо-страницы
- Motion: sticky header, before/after, появление секций

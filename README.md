# Культурное наследие — «Живой архив»
Сайт АНО ДПО «Культурное наследие».

Идея: нить переплёта, которая прошивает страницу и карту городов. Literata и PT Sans; #77263B, #F7F2E8, #20201D, #AF8954.

## Команды
- `npm ci` и `npm start` — локальный просмотр
- `npm run build` — сборка-предпросмотр (noindex, без Метрики)
- `npm run build:prod` — боевая сборка в `dist/` (индексация открыта, адреса боевого домена)
- `npm run check` — ссылки, метатеги, дубли, отсутствие встроенных стилей и скриптов

Каждый push в `main` собирает сайт и публикует его в GitHub Pages.

## Где что менять
- Летопись: `src/_data/chronicle.json`
- Проекты: `src/_data/projects.js`
- Люди: `src/_data/people.json`
- Документы: `src/_data/docs.js`
- Меню, телефон, почта: `src/_data/site.json`
- Стили и скрипты: `src/assets/css`, `src/assets/js` (в HTML их нет)
- Картинки: `src/assets/img`, список и источники — `src/_data/images.json`

SEO-таблица: `docs/seo.csv`. Перенос адресов: `docs/migration.csv`, правила для Apache: `deploy/htaccess.txt` (перед выкладкой проверить на копии).

## Метрика
Номер счётчика — `metrika` в `src/_data/site.json`. Счётчик включается только в боевой сборке и после согласия посетителя. Цели стоят в атрибутах `data-goal`.


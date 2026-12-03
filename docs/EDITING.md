# How to edit the site / Как править сайт

Site: https://blueche91.github.io/gearhelper-releases/
It updates by itself about a minute after a push to `main`.

## English

All texts are in `docs/content.json`. Section `en` is English, `ru` is Russian. Change both.
You can edit it right on GitHub: open the file, press the pencil, save ("Commit changes").

- **Change a text:** find the line and change the words inside the quotes. Keep the quotes and commas.
  Inside a text, write `\"` for a quote.
- **Add a device:** in `devices`, find the group and add one line to `items`, for example
  `"Razer mice", "Logitech mice", "SteelSeries mice"`. Do it in `en` and `ru`.
  A new group: copy a `{ "group": ..., "items": [...] }` block.
- **Add a feature:** copy one `{ "icon": ..., "title": ..., "text": ... }` block in `features`.
  Add `"experimental": true` to show the "experimental" tag. Icons: mouse, keyboard, headset,
  battery, mic, import, laptop, sound.
- **Add a screenshot:** put the PNG into `docs/img/`, then add a line to `screenshots` at the top:
  `{ "file": "img/name.png", "en": "what it shows", "ru": "что на нем" }`. The first one is the big picture on top.
- **Check before saving:** a missing comma breaks the page. Paste the file into any JSON checker
  (for example jsonlint.com) if unsure.

The page look is in `style.css`, the layout in `app.js`. Text never needs those.

## По-русски

Все тексты лежат в `docs/content.json`. Раздел `en` английский, `ru` русский. Правьте оба.
Можно прямо на GitHub: открыть файл, нажать карандаш, сохранить («Commit changes»).

- **Поменять текст:** найдите строку и поменяйте слова внутри кавычек. Кавычки и запятые не трогайте.
  Кавычку внутри текста пишите как `\"`.
- **Добавить устройство:** в `devices` найдите группу и добавьте одну строку в `items`, например
  `"Мыши Razer", "Мыши Logitech", "Мыши SteelSeries"`. В `en` и в `ru`.
  Новая группа: скопируйте блок `{ "group": ..., "items": [...] }`.
- **Добавить функцию:** скопируйте блок `{ "icon": ..., "title": ..., "text": ... }` в `features`.
  Добавьте `"experimental": true`, чтобы показать метку «проба». Значки: mouse, keyboard, headset,
  battery, mic, import, laptop, sound.
- **Добавить скриншот:** положите PNG в `docs/img/` и добавьте строку в `screenshots` в начале файла:
  `{ "file": "img/name.png", "en": "what it shows", "ru": "что на нем" }`. Первый идет большой картинкой сверху.
- **Проверка:** пропущенная запятая ломает страницу. Если сомневаетесь, вставьте файл в любую проверку JSON
  (например jsonlint.com).

Внешний вид в `style.css`, раскладка в `app.js`. Для текста их трогать не нужно.

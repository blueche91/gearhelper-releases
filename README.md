# Gear Helper
**Website / Сайт: https://blueche91.github.io/gearhelper-releases/**

A light Windows app for gaming mice, keyboards, headsets and laptops. A lighter alternative to Logitech G HUB, Razer Synapse, ASUS Armoury Crate and G-Helper.

[Русская версия ниже](#gear-helper-по-русски)

**[Download the latest version](https://github.com/blueche91/gearhelper-releases/releases/latest)**

![Razer mouse: DPI and polling rate](images/mouse.png)

## What it does

- **Mice:** change mouse DPI with a slider, a number field or presets (400, 800, 1600, 3200) and set the polling rate (125, 500, 1000 Hz). Razer mice also get DPI levels, button settings and sleep. Settings come back by themselves when the mouse wakes up or reconnects.
- **Keyboards:** F1-F12 key mode on Logitech K380 and similar keyboards; Keychron settings on their own page.
- **Headsets:** Logitech PRO X and similar: volume, sidetone, equalizer with G HUB presets and your own presets.
- **Battery:** the charge of your mouse, keyboard and headset next to the clock and right on the taskbar. AirPods and Beats charge too (experimental).
- **Microphone processing (experimental):** noise removal, even loudness and tone presets, a record and listen test, and voice effects (phone, radio, robot, pitch shift, echo and more). Works in Discord, Teams and other voice apps. Off by default.
- **G HUB profile import:** brings your G HUB settings over.
- **ASUS laptops (experimental):** performance modes, keyboard backlight, battery charge limit, fan speeds and your own fan curve, GPU mode, laptop profiles that switch on AC or battery. A feature shows only after the laptop firmware confirmed it supports it.
- **HP laptops (experimental, read only):** shows what the HP BIOS reports.
- **Sound:** volume, mic level and boost, default devices.

Most features are tested on a small number of devices. Anything marked experimental may not work on your model.

## Supported devices

- Razer mice
- Logitech mice, keyboards (K380 and similar) and headsets (PRO X and similar)
- Keychron keyboards (USB and 2.4G receiver)
- Bluetooth headphones, including AirPods and Beats (charge)
- ASUS laptops (ROG and others with the ASUS firmware interface)
- HP laptops (read only)

Other devices may show up with limited info, such as name and charge.

![Logitech PRO X headset](images/headset.png)

## Download and run

1. Open the [latest release](https://github.com/blueche91/gearhelper-releases/releases/latest) and download `gearhelper.zip` (or just `gearhelper.exe`).
2. Unzip it into a folder of your own, for example Documents. No install needed. Keep it out of Program Files, or the app cannot update itself.
3. Close Razer Synapse and Logitech G HUB first, so they do not fight over the device.
4. Run `gearhelper.exe`.

Works on Windows 10 and 11. The app is not code signed, so Windows SmartScreen may say "Windows protected your PC". Click "More info", then "Run anyway".

Admin rights (UAC) are asked only for the one action that needs them, never at start.

The app checks for a new version once a day and asks before it updates. Updates are signed and checked before install.

![Microphone voice processing](images/mic.png)

## Privacy and weight

- No background service and no polling when nothing is open. The tray icon costs almost nothing.
- No telemetry. Diagnostics are sent only when you press "Send diagnostics" in Help, and the app asks you before anything leaves your PC.
- No third-party drivers. Gear Helper talks to devices only through what Windows and the vendor already installed (HID, WMI, the vendor ACPI device).

Settings live in `%APPDATA%\Gear Helper`, logs in `%LOCALAPPDATA%\Gear Helper\logs`.

![ASUS laptop profiles](images/laptop.png)

## Feedback

Found a bug or want your device supported? Open an [issue](https://github.com/blueche91/gearhelper-releases/issues). The "Send diagnostics" button in the app collects what is needed to add a device.

Third-party licenses: `THIRD-PARTY.txt` in the zip and "Licenses" in the app.

---

# Gear Helper по-русски

Легкая программа для Windows: игровые мыши, клавиатуры, гарнитуры и ноутбуки. Легкая замена Logitech G HUB, Razer Synapse, ASUS Armoury Crate и G-Helper.

**[Скачать последнюю версию](https://github.com/blueche91/gearhelper-releases/releases/latest)**

## Что умеет

- **Мыши:** DPI ползунком, числом или кнопками (400, 800, 1600, 3200), частота опроса (125, 500, 1000 Гц). У мышей Razer еще ступени DPI, кнопки и сон. Настройки сами возвращаются, когда мышь просыпается или снова подключается.
- **Клавиатуры:** режим клавиш F1-F12 на Logitech K380 и похожих; настройки Keychron на своей странице.
- **Гарнитуры:** Logitech PRO X и похожие: громкость, самопрослушивание, эквалайзер с пресетами G HUB и своими.
- **Заряд:** заряд мыши, клавиатуры и гарнитуры возле часов и прямо на панели задач. Заряд AirPods и Beats (проба).
- **Обработка микрофона (проба):** шумодав, ровная громкость, тембр, запись и прослушивание, эффекты голоса (телефон, радио, робот, высота голоса, эхо и другие). Работает в Discord, Teams и других программах для звонков. По умолчанию выключена.
- **Импорт профилей G HUB:** переносит ваши настройки из G HUB.
- **Ноутбуки ASUS (проба):** режимы производительности, подсветка клавиатуры, предел заряда батареи, обороты вентиляторов и своя кривая, режим видеокарты, профили ноутбука с переключением от сети и от батареи. Функция показывается только после того, как прошивка ноутбука подтвердила ее.
- **Ноутбуки HP (проба, только чтение):** показывает, что сообщает BIOS HP.
- **Звук:** громкость, уровень и усиление микрофона, устройства по умолчанию.

Большая часть проверена на небольшом числе устройств. То, что помечено как проба, может не работать на вашей модели.

## Поддерживаемые устройства

- Мыши Razer
- Мыши, клавиатуры (K380 и похожие) и гарнитуры (PRO X и похожие) Logitech
- Клавиатуры Keychron (USB и приемник 2.4G)
- Bluetooth-наушники, в том числе AirPods и Beats (заряд)
- Ноутбуки ASUS (ROG и другие с интерфейсом прошивки ASUS)
- Ноутбуки HP (только чтение)

Другие устройства могут показываться с неполными сведениями, например только имя и заряд.

## Скачать и запустить

1. Откройте [последний выпуск](https://github.com/blueche91/gearhelper-releases/releases/latest) и скачайте `gearhelper.zip` (или только `gearhelper.exe`).
2. Распакуйте в свою папку, например Документы. Установка не нужна. Не кладите в Program Files: иначе программа не сможет обновиться.
3. Сначала закройте Razer Synapse и Logitech G HUB, чтобы они не спорили за устройство.
4. Запустите `gearhelper.exe`.

Работает на Windows 10 и 11. Программа не подписана, поэтому SmartScreen может написать «Windows защитила компьютер». Нажмите «Подробнее», потом «Выполнить в любом случае».

Права администратора (UAC) запрашиваются только для того действия, которому они нужны, и никогда при запуске.

Раз в день программа проверяет новую версию и спрашивает, обновиться ли. Обновления подписаны и проверяются перед установкой.

## Приватность и легкость

- Нет фоновой службы и нет опроса устройств, когда ничего не открыто. Значок в трее почти ничего не потребляет.
- Нет телеметрии. Диагностика отправляется только по кнопке «Собрать и отправить» в «Помощи», и программа спрашивает перед отправкой.
- Нет сторонних драйверов. Программа работает только через то, что уже поставили Windows и производитель (HID, WMI, ACPI-устройство производителя).

Настройки: `%APPDATA%\Gear Helper`, логи: `%LOCALAPPDATA%\Gear Helper\logs`.

## Обратная связь

Нашли ошибку или хотите поддержку своего устройства? Создайте [issue](https://github.com/blueche91/gearhelper-releases/issues). Кнопка отправки диагностики в программе собирает все, что нужно для добавления устройства.

Сторонние лицензии: `THIRD-PARTY.txt` в архиве и кнопка «Лицензии» в программе.

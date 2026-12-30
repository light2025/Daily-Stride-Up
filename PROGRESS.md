# Progress

Last updated: 30 December 2026. Last shared version: **1.1.0** (`versionCode 2`). **1.2.0** (`versionCode 3`) was built but not tried on a phone. **1.3.0** (`versionCode 4`) holds everything since: it is built as `DailyStrideUp-1.3.0.apk`, and **not tried on a phone yet**.

Read this first when picking the project up on another computer or in a new chat.

## Rules to keep

1. **Never lose the data people already have.** Streaks live on the phone in `localStorage`. Do not change:
   - the app id `app.ember.streaks`
   - the storage key `ember.v2`
   - the saved shape `{habits, namaz, dhikr, quran, settings}`. Adding fields is fine if older data without them still loads.
   - the web origin (leave `server` settings out of `capacitor.config.json`)
2. **Install updates over the old app, never uninstall first.** Android only allows this when both APKs are signed with the same key, and `versionCode` must go up each release.
3. **Do not change the Quran font files** (subset, convert, rename inside). The KFGQPC license allows sharing them but not modifying them.

## Before publishing on Google Play or the App Store

Remind the owner of this list whenever a release is planned. Nothing here blocks testing on their own phone.

**Permissions and licenses**
- [ ] **QPC V2 and V4 Tajweed fonts:** ask the King Fahd Quran Printing Complex for written permission. The V4 files say "All rights reserved" and no license was found for V2. Without permission, remove `v2` and `v4` from `QF()`.
- [ ] **Quran.com content** (transliteration, page codes, extra scripts, page fonts): needs a Quran Foundation developer account and a credit in the app. Text may be kept for one week at most, which `qGet()` follows.
- [ ] **QuranEnc** (Arabic and Saheeh International): free to use if unchanged, credited with its version, kept up to date and not shown beside unsuitable ads. The credit is under each surah. Check the version number (1.1.2 now) before each release.
- [ ] **Icon packs and the videos in `assets/`:** confirm the license covers a published app, and keep the source files out of the public repo. `.gitignore` leaves out the packs and `assets/animations/`, so copy them by hand to another computer. Only `tools/build-icons.mjs` needs the packs, the app does not.

**Content**
- [ ] **Islamic calendar and 99 Names:** the texts in `vendor/islamic.js` and `vendor/names.js` were written for this app and cite their sources from memory. Have someone with knowledge read them before release.

**To buy or set up**
- [ ] Google Play developer account (one-time fee)
- [ ] Apple Developer Program (yearly fee), a Mac or a cloud Mac to build on, and an iOS project (not started)
- [ ] Release signing key, kept in two safe places
- [ ] Privacy policy page. Both stores ask for one because the app uses location

## Status

### Done in 1.3.0 (built, not tried on a phone)
- **Pull to refresh:** pull any page down from its top (Today, all Islamic parts, Stats, Settings, activity pages, Quran reader). A liquid follows the finger with one of six pictures in it: drop, flame and wave, or moon, lantern and eight-point star on Islamic pages. Today deals from all six when Islamic features are on. None plays twice in a row. It redraws the page, sends reminders again and reads the location again for people who use My location. With Animations off it only refreshes.
- **Qibla compasses:** four styles, Stride, Arab desert, Old London and Modern English. Picked under the compass or in Settings, Appearance. The small compass on the salah card follows, and each needle swings in its own way.
- **Salah rows:** every button in use stands on the row itself, 36 pixels wide with a larger touch area. Nothing is hidden behind a tap. A line above the rows names them.
- **Salah card:** the last 14 days as streak blocks, a tap opens the whole map with its weeks, the longest streak and the perfect run. The five prayers and the map at the foot of the page are gone.
- **Today:** the Salah card shows the present prayer large, with its times and the time left.
- **Mouse wheel:** smoothed by Lenis on a computer. Phones keep their own scrolling, which Lenis does not touch.
- **Flames:** three drawn flames with round tips, one from day 1, one from day 7 and one from day 21. They are on every streak: Today, Salah, dhikr, activity pages, Stats, startup. Each layer moves at its own pace, some against each other, about 28 times a second and only while visible.
- **Streak shows:** *blast* (an ember pulls sparks in and goes off), *rise* (a wall of fire climbs the page) and *swirl* (three wisps meet and the flame opens over the page). Each fills the whole page, and any flame can appear in any show. Shows and flames are dealt so none repeats before all were seen. A tap drains the page into that point.
- **Challenges:** 7, 21 or 40 days, or another length, of one thing: something already tracked, a ready-made activity, Salah, Quran or dhikr. One mark per day up to 40 days. It is the old Focus, saved the same way, so running ones go on. When it ends, the next length is offered.
- **Startup:** three slides that swipe. Welcome (Get started, Import backup), Quick setup (Islamic tools with city and prayer reminders, System/Light/Dark), and an offer of a first challenge that can be skipped. New installs follow the system appearance.
- **Permissions when needed:** notifications are asked for once there is something to remind of, the location only on Use my location or the first time the Qibla is opened.
- **What's new:** shown once after an update (`openNews()`, saved as `settings.seen`). Rewrite its text for each release.
- **Clean start on a new phone:** Google backup and phone to phone transfer no longer carry the data over (`allowBackup="false"` and `data_extraction_rules.xml`). Updating the app keeps everything. To move phones, people save a backup and use Import backup.
- **Islamic tab:** the title opens a menu behind the page, which tips down in 3D: Salah, Quran, Dua & dhikr. The Qibla opens from the compass on the salah card.
- **Salah page:** the date and a card with the present prayer, its times and the time left stay on top and fold while scrolling. One row per prayer. Salah options also switches Duha, Witr, Tahajjud and the times without prayer.
- **Before the next prayer:** a notice 5, 10, 15 (default) or 30 minutes ahead, or off. People who had prayer reminders off keep this one off too.
- **Quran:** second part of the Islamic tab. All 114 surahs, with translation, transliteration or Arabic only, six Arabic fonts and four text sizes. A surah is fetched when first opened and kept on the phone. One button saves all 114.
- **Reading goal:** ayahs a day, with its own streak and the same celebrations. Continue reading, bookmarks, reminders per surah, and a reset that can keep the streak.
- **Dhikr:** drag to order or sort in one tap. Auto count from 0.25 seconds.
- **Offline Qibla map:** tap your place to get the direction, plus how far to turn from the sun. The app explains why before it asks for the location.
- **Panels:** the page tilts back and up while a panel rises.
- **Quran by parah:** the list can be switched between 114 surahs and 30 parahs (South Asian division), each with its own progress.
- **Follow along:** the play button in the reader moves a highlight word by word through the chosen ayah and stops at its end. Pause, stop and 10 to 150 words a minute. It keeps its own pace, there is no audio.
- **Avoid tasks:** a task can grow its streak when it is *not* done. One attempt at any time breaks it. Attempts are counted with their times, and whole 24 hours without one are counted by the clock. Can be switched either way later without losing the streak.
- **Auto count per dhikr:** each dhikr can have its own seconds, else the one from Settings is used.
- **Numbers:** digits have one width and only the ones that change slide, everywhere except the compass, calendar grids and record lists.
- **Islamic calendar:** tap the Hijri date in the Islamic tab. Months, events, special nights with their times, white days and moon sighting. Dates can be moved a day to match the local moon. Streaks and all other screens follow the normal calendar.
- **99 Names:** second part of Dhikr, a dial to flick. It loses speed and stops at a name, which is enlarged under a glass block. After a short pause its meaning and when to call come up as two panels, one above the other. Each name passing gives a tick and a short vibration (Dial sound and Vibration in Settings). Tapping the glass spins it at random.
- **Prayer times:** every prayer shows its start and end. Duha, Witr and Tahajjud are optional rows. The three times without prayer (sunrise, sun at its highest, sunset) stand between the rows, as estimates of 15, 10 and 15 minutes.
- **Quran pages:** the list and the reader also go by the 604 pages of the Madinah Mushaf, grouped by parah, with the page number at the foot of each page.
- **Reading colors:** seven page colors, brightness and warm light, for the reader only.
- **Follow along:** play grows a highlight through each ayah and goes on to the next, in page view also to the next page. Arabic fills from the right, English from the left.
- **Duas:** 51 duas in 11 groups with source, and one that fits the time of day.
- **Salah buttons:** Prayed, On time, Jamaat, Khushu, Sunnah and Dhikr can each be switched on or off, from the Salah page or Settings. The perfect run needs every button that is on. Jamaat also fills On time, and Khushu fills On time and Jamaat (`tapBits()`). The choice is kept by date, so older days are judged by the buttons they had.
- **Settings:** eight groups that unfold one at a time. Salah, Quran and Dhikr appear only when Islamic features are on.
- **Icon style everywhere:** the chosen style now also draws the small controls (arrows, play, undo, reset, focus, tabs).
- **Surah heading:** framed name, place, parah and progress, with Bismillah under it. Al-Fatihah shows it as ayah 1, and At-Tawbah has none, as in the Mushaf.
- **New logo:** three orange shapes on teal, for the launcher, themed icon, splash, status bar and in-app mark.
- **Notifications:** new design in the app and on Android, with stickers, color, Mark done and In 10 minutes. The pinned one has a progress ring and bar. The Java part was only checked for syntax.

### Done in 1.2.0
- **Icon packs:** the plump flat, solid, sticker and outline packs replace Phosphor. Settings has an icon style picker (Mixed is the default) and every settings row has an icon. Icons move by kind: bells ring, hearts beat, flames flicker.
- **Quran fonts:** QPC Hafs, KFGQPC Nastaleeq and Quran Symbols, bundled in `vendor/fonts/`. Arabic font picker in Settings. Surah Header was left out: it carries no license.
- **Qibla compass:** third part of the Islamic tab, corrected to true north on Android. The Kaaba stays in the center and a springy needle points to it.
- **Settings behind the pages:** opening Settings tilts the current page away to the left in 3D. Tapping the page, the X or the back button returns to it.
- **Islamic tab:** the top stays in place, only the part under it slides. It can also be swiped.
- **Motion:** pages, dates, stats ranges and tab pills slide with a small bounce, in the direction you move. Off when Animations is Off or the phone asks for reduced motion.
- **Bars and stickers:** progress bars, charts and the dashboard gauge are thick with softly rounded corners (`arcBox()` draws the round ones). Icons that are not buttons have no tile behind them.
- **Dropdowns:** boxes that grow to show their choices, used for the calculation method, the calendar and the Stats filter.

### Done in 1.1.0
- **Clean first run:** new installs start empty with a welcome screen (starter activities, Islamic features, restore a backup). People with saved data go straight in.
- **Reminders:** scheduled up to 30 days ahead, at most 400 at once, and only changes are sent to the phone. A last notification asks the person to open the app before reminders run out.
- **Use my location:** the missing Android location permissions were added.
- **Backup and restore:** in Settings. A restore can be undone, and backup files are checked field by field.
- **Damaged data:** if saved data cannot be read, a copy is kept under `ember.v2.broken`.
- **Logo:** two rising strides and a flame, used for the launcher, themed icon, splash, notification and in-app mark.
- **Icons:** activity and feature icons are Phosphor duotone, with 16 more to choose from.
- **Streak colors:** 16 presets. New streaks avoid colors already in use. Existing streaks keep theirs.

### Checked
- Data saved by the previous version opens in 1.1.0 with identical habits, history and streaks (tested in a browser).
- Backup, restore, undo, damaged data and unsafe backup files (tested in a browser).
- Reminder scheduling against a simulated phone.
- The Android debug APK compiles.

### Not checked yet: needs a real phone
- [ ] Install over the previous version on a phone that has streaks, and confirm they are all there
- [ ] Reminders arrive, including after a few days without opening the app and after a restart
- [ ] Use my location
- [ ] Save a backup and restore it
- [ ] The new app icon, splash screen and notification icon
- [ ] Names dial: tick sound and vibration keep up with a fast spin
- [ ] Glass block and panels of the 99 Names on a slower phone
- [ ] Follow along with the screen kept on, on a phone
- [ ] Have a scholar read the duas and the texts about prayer times before a store release
- [ ] Avoid tasks across midnight, and the streak screen the next morning
- [ ] Follow along on a slower phone, in the Tajweed font
- [ ] Qibla compass against a known direction
- [ ] Streak celebration runs smoothly on a slower phone
- [ ] New notifications: sticker, color, progress ring, and both buttons with the app closed
- [ ] Location question, and the offline map when it is refused
- [ ] Quran opens in flight mode after a surah was saved

- [ ] Flames on Today and the three streak shows on a slower phone (Animations: Lite is the way out)
- [ ] The notice before a prayer, with the app closed
- [ ] A new phone starts empty, and Import backup brings the data over
- [ ] Notification question comes after setting the first reminder, not on the startup slides
- [ ] Startup slides under a finger, and the tilt of the Islamic menu
- [ ] Pull to refresh under a finger: it must not start while scrolling, and the picture must stay clear of the status bar
- [ ] The four compasses while turning the phone

### Next
- [ ] Plus: a page with what it unlocks, a one-time price and Restore purchases. Needs a decision on which features are paid, and store billing
- [ ] Bundle the fonts (Bricolage Grotesque, Jost). They load from Google, so a first launch without internet falls back to plain ones
- [ ] Update Capacitor 8.6 to 8.7 and run `npm audit fix` (2 warnings, in build tools). Leave Capacitor 9 for later
- [ ] Release signing key. Changing the key forces an uninstall, so people must save a backup in the app first

## Set up on another computer

Needs Git and Node. The APK also needs Android Studio with the Android 36 SDK, and **JDK 25**. If the build says no matching toolchain was found, either install JDK 25 or change `jvmToolchain(25)` in `android/build.gradle` to the JDK you have (21 or newer).

```
git clone https://github.com/light2025/Daily-Stride-Up.git
cd Daily-Stride-Up
npm install
python -m http.server 5179
```

Open `http://localhost:5179`. For the APK on Windows, run `npm run apk`.

**Signing key:** it is not in this repo and must never be, because the repo is public. Before building an update for people who already have the app, copy `C:\Users\<you>\.android\debug.keystore` from the computer that built their current version to the same place on the new one. Do this before the first build there.

## Where things are

| What | Where |
| --- | --- |
| The whole web app (styles, screens, logic) | `index.html`, split by `/* ---------- name ---------- */` comments |
| Saving and loading | `load()`, `save()` |
| Startup slides | `openWelcome()`, `renderW()`, `wMove()` is the swipe, `endWelcome()` |
| Challenges | `focusInfo()`, `fDots()`, `renderFocus()` is the picker, `saveFocus()`, `CHAL`. Saved as `settings.focus` |
| What's new | `openNews()` |
| Backup and restore | `backup()`, `readBackup()`, `openRestore()`, `undoRestore()` |
| Avoid tasks | `avoids()`, `isDone()`, `dayVal()`, `clean()`, `openSlip()`, `cheerClean()`. Saved per habit as `avoid`, `since`, `sinceAt`, `slips` |
| Islamic calendar | `vendor/islamic.js` holds the events; `hj()` gives the Hijri date, `hEvents()` what is on a day, `renderHcal()` draws it |
| 99 Names | `vendor/names.js`; `namesHTML()`, `nmDraw()`, `nmStep()` is the motion, `nmTick()` the click |
| Numbers that roll | `rollScan()`, `rollIn()`; add a selector to `NOROLL` to keep a place still |
| Reminders | `reminders()` builds the list, `pushReminders()` sends changes to the phone |
| Salah buttons | `PB` lists them (one bit each), `nMask()` gives those in use on a day, `openTrack()` is the panel. Saved as `namaz.track` |
| Islamic tab parts and menu | `ITABS`, `iMenu()`; `nowCard()` is the salah card, `salahHTML()` the rows |
| Notice before a prayer | `noteSoon()`, `BEFORE`. Saved as `namaz.before` |
| Prayer ends, times without prayer | `PEND`, `NOP`, `openNoPray()` |
| Quran pages | `PAGES` in `vendor/surahs.js` (Tanzil.net, CC BY 3.0, keep the credit), `pgParts()`, `openPage()` |
| Reading colors | `PAPERS`, `qLook()` |
| Follow along | `qFollow()`, `qStep()` |
| Duas | `vendor/duas.js`, `duaHTML()` |
| Settings groups | `renderSettings()`, `grp()`, `accSet()` is the unfolding, `goSet('salah')` opens one |
| Streak colors, icons, starter activities | `PAL`, `ICONS`, `TPL`; `freshColor()` picks an unused color |
| App color themes | `THEMES`, `applySettings()` |
| Logo | `mark()`, `vendor/logo.svg`, `assets/play-store-icon-512.png` |
| Flames | `vendor/flame.js`: shapes in `FLAMES`, motion in `flLive()`, sparks in `fxMake()`. `flame(days)` draws one, `flTick()` keeps them alive |
| Other graphics | the "graphics" section |
| Streak celebration | `celebrate()`, `closeCelebrate()`, `CELP` holds the colors, `WIPES` what floods the page |
| Icons | packs in `assets/`, turned into `vendor/icons/*.css` by `node tools/build-icons.mjs`; roles and motion in `vendor/icons/icons.css`; `icons.html` shows them all |
| Quran | `vendor/surahs.js` lists the surahs and parahs; `qFollow()` and `qStep()` move the highlight; `qText()` and `qExtra()` fetch and keep the text; `qDraw()` is the reader; `qMark()` counts ayahs |
| Offline map | `vendor/map.js` (Natural Earth, public domain); `mapHTML()`, `qmDraw()`, `sunAt()` |
| Notification pictures | `node tools/build-notification-icons.mjs`; what each one says is in `noteHabit()`, `notePrayer()`, `noteQuran()` |
| Arabic fonts | `ARF`, `ayah()`, `vendor/fonts/` |
| Qibla | `qibla()`, `qbStart()`, `qbEvent()`; `qbStep()` is the needle spring |
| Settings tilt | `.deck` styles, `showTab()`, `closeSettings()` |
| Sliding motion | `slideIn()`, `goDate()`, `setTab()`, `renderNav()`; `pill` moves the segmented controls |
| Dropdowns | `dd()`, `ddBox()`, `ddPick()` |
| Pull to refresh | `vendor/pull.js`: the pictures in `PDRAW`, the liquid in `pullMake()`. The gesture and `pullWork()` are at the end of the events section |
| Compass styles | `vendor/compass.js`: `QART` draws them, `QSKINS` lists them. `qbArt()`, `qbMini()`, `skinRow()`. Saved as `settings.qskin` |
| Streak blocks | `heatParts()` for the map, `nowCard()` for the row on the salah card |
| GSAP, Lenis (MIT) | `vendor/gsap.min.js`, `vendor/lenis.min.js` |
| Android plugin (pinned notification, volume keys, saving backups, magnetic declination) | `android/app/src/main/java/app/ember/streaks/` |
| Android icons and splash | `android/app/src/main/res/` |

`www/` is generated by `npm run build`. Do not edit it.

## Quick checks before each release

1. In the browser console, `selfTest()` should return `all passed`.
2. Tap through the startup slides, then `seed();save();refresh()` in the console fills the app with demo data. **It replaces what is saved in that browser**, so use it only for testing.
3. Raise `versionCode` and `versionName` in `android/app/build.gradle`, `version` in `package.json`, and `VERSION` in `index.html`. Rewrite `openNews()`: it opens by itself when `VERSION` changes.
4. Install over the previous version on a phone with real streaks before sharing it.

# Daily Stride Up

A minimal habit and streak tracker. No login, no cloud: everything stays on the device.

- Any activity can be the focus for days, months, or until you change it
- Reminders, a pinned status notification, and stats by week, month, 3 months and year
- Optional Islamic features: salah times and tracking, and a dhikr counter whose count shows in the status bar

## Run

The web app is a single file, `index.html`. Serve the folder with any static server, for example:

```
python -m http.server 5179
```

## Android APK

Needs Node and Android Studio (its bundled JDK and SDK).

```
npm install
npm run apk
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

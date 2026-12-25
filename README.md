# Daily Stride Up

A minimal habit and streak tracker. No login, no cloud: everything stays on the device.

Picking this up again? Start with [PROGRESS.md](PROGRESS.md).

- Any activity can be the focus for days, months, or until you change it
- Reminders, a pinned status notification, and stats by week, month, 3 months and year
- Optional Islamic features: salah times and tracking, and a dhikr counter whose count shows in the status bar

- Backup and restore: one file with everything, from Settings

## Updating without losing data

Streaks are stored on the phone under the app id `app.ember.streaks` and the key `ember.v2`. Keep both, and always install a new version over the old one.
Android only allows that when both APKs are signed with the same key, so build on the same computer (or with the same keystore) and raise `versionCode` each time.
Before switching to a new signing key, save a backup in the app first, since that change needs an uninstall.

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

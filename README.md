# Alisa's Ugama Revision: home-screen app with family sync

Same set-up as Maths Heat: a home-screen web app that works offline, with progress synced between phones.

- Planned address: https://londonsojourn.github.io/ugama/ (once the files are uploaded to a GitHub repository called `ugama`)
- Sync: uses the same Firebase project as Maths Heat and the same family code (kept privately, not in this repository).
  Ugama progress is stored in its own record, so it never mixes with maths. No Firebase changes are needed.

## Put it online (once, about 3 minutes)
1. On github.com (signed in as londonsojourn): **+** → **New repository** → name `ugama` → **Public** → **Create repository**.
2. Click **uploading an existing file**, drag in everything in this folder, **Commit changes**.
3. **Settings → Pages** → Source: **Deploy from a branch**, Branch **main**, folder **/ (root)** → **Save**. After a minute the address above works.

## On each iPhone (about 1 minute)
1. Open the address in **Safari** → **Share** → **Add to Home Screen** → **Add**. The icon is a blue owl called "Ugama".
2. Open it from the icon. Tap **Kemajuan · Progress**, type your family code into **Family code** and tap **Join**.
3. The small dot next to the stars shows sync: green = up to date, orange = offline (catches up later).

## What's in the app
- **Hari ini · Today**: about 20 minutes a day, four tasks, rotating subject.
- **Asas · Basics** (start here if things feel hard): Jawi letters, easy everyday words with pictures, Islam basics (rukun Islam, rukun iman, the 5 prayers, the 4 holy books).
- **Baca soalan · Read the question**, **Belajar Melayu · Malay**, **Kata · Words** (incl. Spell it), **Latihan · Practice**, **Tulis · Write**, **Ujian · Mock exam** (Read to me / On my own), **Jawapan · Answers**.
- **Kemajuan · Progress**: stars, day streak, last 4 weeks, mock exam scores both ways, written answers done, sync and Start fresh.

## Updating
Upload changed files to the same repository (Add file → Upload files) and change the version in `sw.js` (alisa-ugama-v1 → v2). Phones get the new version the next time they open the app online.

## What is stored online
Only stars, days practised, scores and which cards are done. No names, emails or photos.

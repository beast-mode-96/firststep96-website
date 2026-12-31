# First Step Learning – Free Learning App for Kids Ages 2 to 5

**Live app: https://firststep.msr4096.com/**

First Step Learning (FirstStep96) is a free early learning app for children ages 2 to 5 in
Urdu, English and Arabic. Children tap big illustrations and hear the
name spoken in the selected language: animals, weather, fruits,
vegetables, food, body, family, home, clothes, transport, colours,
shapes, day and night, feelings, opposites, counting 1 to 20, English
ABC, Urdu letters, Arabic letters, good habits and safety — 343 items
with recorded name audio in all three languages.

- Ages 2 to 3: identification only — tap a picture, hear its name.
- Ages 3 to 5: everything, plus matching, find-the-different, tracing,
  colouring, memory, puzzle, rhymes and moral stories.
- No ads, no accounts, no tracking, strictly educational content.
- Works offline after first load (PWA, installable on Android and iPhone).
- All categories: https://firststep.msr4096.com/learn/index.html

بچوں کے لیے مفت تعلیمی ایپ: تصویر دبائیں اور اردو، انگریزی یا عربی میں
نام سنیں۔ جانور، پھل، رنگ، اردو حروف اور گنتی۔ کوئی اشتہار نہیں۔

تطبيق تعليمي مجاني للأطفال من عمر سنتين إلى خمس سنوات: اضغط على الصورة
واستمع إلى الاسم بالعربية أو الأردية أو الإنجليزية. بدون إعلانات.

## Android app

Latest signed APK, v1.1.0 (installs over v1.0.0 as an update,
works fully offline):
https://github.com/beast-mode-96/firststep96-website/releases/download/v1.1.0/firststep96-v1.1.0.apk

All releases:
https://github.com/beast-mode-96/firststep96-website/releases

## Notes for developers

First load downloads only `index.html`, `theme.min.css` and
`app.min.js` (about 27 KB total). Photo and recorded-audio pack files
download on the first press of that category/item only, then the
service worker caches them for offline play. The SVG picture art
(`art.js`) likewise loads on the first category/game press, not on
page load. Sources are `app.js`, `art.js` and `theme.css` (one theme
file); the served `*.min.*` files are generated — after editing a
source, run `node tools/minify.mjs` from the project folder (tests
fail on a stale minified file). Mouse click, touch and keyboard all
work. Open `index.html`.

Roadmap (day-wise, all for ages 2 to 5): Day 1 matching (done),
Day 2 find different (done), Day 3 tracing (done), Day 4 colouring
(done), Day 5 memory (done), Day 6 puzzle (done), Day 7 rhymes
(done), Day 8 moral stories (done), Day 10 backup file save/restore
(done). Rhymes/stories are each
language's own original material (Urdu for Urdu, Arabic for Arabic,
English for English), never translated from another language.


Security/privacy development: child age mode is enforced at the category runtime and deep links cannot change the selected age. Settings backups export exactly age and language, with explicit confirmation; media packs must be local data URIs and fallback speech must be a local OS voice. Cache only approved shell and public asset paths, preserving downloaded public packs across versions. The web current release uses versioned app.js directly with privacy-guard.js (the older minified artifact is not served by the updated index). Previously signed APKs are unchanged; rebuilding and real mobile testing remain pending. No MSR login imposed on child learning; no parent-sensitive data or action execution enabled.

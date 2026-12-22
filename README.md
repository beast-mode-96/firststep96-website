# FirstStep Education – Free Learning App for Kids Ages 2 to 5

**Live app: https://beast-mode-96.github.io/firststep96-website/**

FirstStep Education (FirstStep96) is a free early learning app for children ages 2 to 5 in
Urdu, English and Arabic. Children tap big real photos and hear the
name spoken in the selected language: animals, weather, fruits,
vegetables, food, body, family, home, clothes, transport, colours,
shapes, day and night, feelings, opposites, counting 1 to 20, English
ABC, Urdu letters, Arabic letters, good habits and safety — 343 items
with recorded name audio in all three languages.

- Ages 2 to 3: identification only — tap a photo, hear its name.
- Ages 3 to 5: everything, plus matching, find-the-different and tracing games.
- No ads, no accounts, no tracking, strictly educational content.
- Works offline after first load (PWA, installable on Android and iPhone).
- All categories: https://beast-mode-96.github.io/firststep96-website/learn/index.html

بچوں کے لیے مفت تعلیمی ایپ: تصویر دبائیں اور اردو، انگریزی یا عربی میں
نام سنیں۔ جانور، پھل، رنگ، اردو حروف اور گنتی۔ کوئی اشتہار نہیں۔

تطبيق تعليمي مجاني للأطفال من عمر سنتين إلى خمس سنوات: اضغط على الصورة
واستمع إلى الاسم بالعربية أو الأردية أو الإنجليزية. بدون إعلانات.

## Android app

Signed APK is on the releases page:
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
Day 2 find different (done), Day 3 tracing (done), Day 4 colouring/drawing,
Day 5 memory, Day 6 puzzle, Day 7 rhymes, Day 8 moral stories,
Day 9 human audio, Day 10 Drive backup. Rhymes/stories are each
language's own original material (Urdu for Urdu, Arabic for Arabic,
English for English), never translated from another language.

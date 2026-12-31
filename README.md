# Our Little Forever — Friendship Website

A polished, responsive friendship scrapbook built with plain HTML, CSS and vanilla JavaScript. It is static-hosting friendly and ready for GitHub Pages.

## Files

- `index.html` — semantic page structure and content
- `style.css` — responsive visual design, layout and animations
- `script.js` — live elapsed-time counter, scroll effects, quiz, typewriter letter and surprise modal

## Customize the friendship start date

Open `script.js` and edit the constants at the top:

```js
const FRIENDSHIP_START_YEAR = 2025;
const FRIENDSHIP_START_MONTH = 10; // November (0 = January)
const FRIENDSHIP_START_DAY = 17;
const FRIENDSHIP_START_HOUR = 19;
const FRIENDSHIP_START_MINUTE = 23;
```

The date is constructed in the visitor's local timezone. The timer calculates elapsed time from the actual current time and refreshes every second. If the chosen start time is in the future on a visitor's device, it displays zero until that moment arrives.

## Customize the words

Edit the text directly in `index.html`. The appreciation letter is in `script.js` in the `letterCopy` constant. Quiz questions and their playful reactions are in the `quizQuestions` array.

## Run locally

No build step, package manager or server is required. Open `index.html` in a modern browser. For a local static server, you can also use VS Code Live Server, but it is optional.

To preview the New Year greeting before midnight, append `?previewNewYear=1` to the page URL, for example `http://localhost:8000/?previewNewYear=1`. Previewing it does not mark the scheduled greeting as seen.

## Deploy to GitHub Pages

1. Sign in to GitHub and create a new repository, for example `our-little-forever`.
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository's root (not inside an extra nested folder).
3. Open the repository's **Settings** tab.
4. In the left sidebar, select **Pages** under **Code and automation**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then click **Save**.
7. Wait for GitHub Pages to publish. The site URL will look like:
   `https://YOUR-USERNAME.github.io/our-little-forever/`
8. Open the URL on your phone and desktop to test the responsive layout and timer.

For a user/organization site repository named `YOUR-USERNAME.github.io`, the URL is:
`https://YOUR-USERNAME.github.io/`

## Notes

- All local asset references are relative (`style.css` and `script.js`), so the site works from a GitHub Pages project URL.
- Google Fonts are loaded from Google Fonts. If a visitor is offline or the font service is unavailable, system fallbacks are used.
- The website does not collect or send any personal data.
- The timer uses the visitor's local timezone. If you want every visitor to see the exact same absolute instant regardless of timezone, use a UTC timestamp instead; this version intentionally follows local time as requested.
- The scroll effects respect `prefers-reduced-motion` where possible.

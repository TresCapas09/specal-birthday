# Birthday Celeb 🎂

A personal, single-page birthday website for **Zia Chloe** (December 16, 2026). It is a small static site (plain HTML, CSS and JS) with a keypad lock, a candle-blowing screen, photo polaroids, day counters, a music toggle and an interactive Lotso bear.

The static site lives in `public/birthday-site/`. A thin React + Vite + Tailwind v4 wrapper (built in Figma Make) previews it in an iframe.

## Quick start

**Option A: open the site directly (no tooling)**
Open `public/birthday-site/index.html` in a browser.

**Option B: run the Vite preview wrapper**
```bash
pnpm install
pnpm dev        # dev server (default port 8443)
pnpm build      # production build
pnpm preview    # preview the build
pnpm format     # format with oxfmt
```

## Project structure

```
public/birthday-site/
├── index.html          # Page shell: lock gate, candle gate, main content
├── content.js          # ALL editable text, dates, PINs, photo paths, switches
├── app.js              # Behavior: gates, counters, music, confetti, Lotso rig
├── styles.css          # Styling and animations
├── vercel.json         # noindex / no-referrer headers for deployment
└── assets/
    ├── photos/         # hero.jpg, march-17.jpg, sept-01.jpg, dec-16.jpg, ...
    └── audio/          # drop bgm.mp3 here
src/App.tsx             # Iframe wrapper that renders the static site
LOTSO_BEAR_ANIMATION_SPEC.md   # Detailed spec for the hugging-bear animation
```

## Customizing (edit `content.js` only)

| What | Where in `content.js` |
| :--- | :--- |
| Names, nickname, display date | Section 1, "Basic details & dates" |
| Milestone dates for day counters | `dates` (`metDate`, `courtshipDate`, `birthdayDate`) |
| Keypad PINs and hints | `lockScreen.acceptedPins`, `wrongPinHints` |
| Turn gates on/off | `gates.pinCode`, `gates.candles` |
| Lotso hug timing and lines | `lotso` (`hugHoldMs`, `caption`, `hint`, hug lines) |
| Music file name | `music.audioFile` |

**Gates:** both gates are currently set to `false` in `content.js`, so the site opens straight to the main page. Set `gates.pinCode` and/or `gates.candles` to `true` before sharing to enable the keypad (accepts `0317` or `0901`) and the candle screen.

**Photos:** put your images in `assets/photos/` and either overwrite the existing filenames or update the `image` paths in `content.js`.

**Music:** add your song as `public/birthday-site/assets/audio/bgm.mp3`. If it is missing, the site plays a built-in music-box lullaby instead.

## Deployment

Deploy the `public/birthday-site/` folder by itself to Vercel (or any static host). `vercel.json` adds `X-Robots-Tag: noindex, nofollow, noarchive` and `Referrer-Policy: no-referrer`, and the page has a `noindex` meta tag, so it stays out of search engines. Only share the link with the intended person.

## Notes

- The microphone "blow out the candles" feature needs microphone permission; the iframe wrapper sets `allow="microphone; autoplay"`.
- Browsers may block autoplay audio until the first tap or click.
- Fonts (Caveat, Fraunces, Plus Jakarta Sans) load from Google Fonts, so they need an internet connection.
- The Lotso bear is inlined SVG so it also works offline over `file://`. See [LOTSO_BEAR_ANIMATION_SPEC.md](LOTSO_BEAR_ANIMATION_SPEC.md).

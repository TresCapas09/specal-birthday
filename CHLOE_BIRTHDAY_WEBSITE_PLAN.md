# Birthday Website Blueprint — December 16, 2026

## 1. Project Overview

- **Recipient:** **Zia Chloe** (with playful *putot* & **RN** references)
- **Occasion:** Her Birthday — **December 16, 2026**
- **Build & Testing Window:** Late November to mid-December 2026
- **Core Timeline:**
  - **March 17, 2026** — When we met / talking stage began
  - **September 1, 2026** — When she accepted courtship *(and when you gave her the Miniso Lotso hugging teddy bear!)*
  - **2026 Milestones** — Nursing board exam pass, RN oath-taking, Ketkai hangouts, everyday candid memories
  - **December 16, 2026** — Her special birthday celebration
- **Emotional Tone:** Cozy, lighthearted, genuine *kilig*, warm humor, low-pressure storytelling (sweet without feeling heavy or overwhelming)
- **Primary Device Target:** Mobile-first (thumb-friendly interactions for phone viewing, since she will likely open the link on her phone), with full desktop support

---

## 2. Visual Direction & Pink Palette ("Soft Strawberry Milk & Rose Stationary")

Since she loves **pink**, the aesthetic should feel curated, warm, and romantic—like a handmade Japanese/Korean stationery scrapbook rather than harsh neon pink.

### Color System
| Role | Color Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Background Primary** | Blush Cream | `#FFF7F9` | Main page canvas, soft and easy on the eyes |
| **Background Secondary** | Petal Mist | `#FCEBF1` | Section alternating backgrounds, Polaroid board |
| **Surface / Cards** | Warm Ivory | `#FFFFFF` | Polaroid frames, letter paper, coupon cards |
| **Primary Accent** | Rosewater Pink | `#E86B92` | Buttons, active states, wax seals, icons |
| **Secondary Accent** | Dusty Peony | `#F4A6BE` | Borders, ribbons, tape strips, subtle badges |
| **Highlight / Foil** | Champagne Gold | `#E5C185` | Candle glow, confetti accents, scratch-off shimmer |
| **Text Primary** | Espresso Rose | `#3D262E` | Headings and body copy (warmer than pure black) |
| **Text Muted** | Mauve Gray | `#7D5E68` | Dates, captions, helper hints |

### Typography Pairing
- **Display / Headings:** *Fraunces* or *Playfair Display* (editorial, warm serif with gentle curves)
- **Body / Letters:** *Plus Jakarta Sans* or *DM Sans* (clean, cozy readability on mobile)
- **Handwritten Captions & Polaroid Notes:** *Caveat* or *Kalam* (gives Polaroids and sticky notes an authentic handwritten feel)

---

## 3. Complete User Journey & Section-by-Section Output

The website is structured as a **guided, chapter-by-chapter experience** so she isn't hit with everything at once.

### Gate 1: The "Secret Date" Keypad Lock Screen
**What she sees first:**
- A cozy pink lock screen styled like a private digital diary with a tiny padlock icon and subtle floating petal particles.
- Prompt: *"Private delivery for the birthday girl. Enter our 4-digit code to unlock."*
- A sleek 4-dot PIN indicator + custom round tactile number buttons (`0–9`, `Clear`, `Hint`).

**How it works:**
- **Accepted PINs:** Both `0317` (March 17) and `0901` (September 1) can unlock it—or `0901` unlocks directly while `0317` gives a cute message like *"Close! That's day one—try the day you said yes to courtship!"* (configurable to whichever you prefer).
- **Wrong PIN Behavior:** Gentle horizontal shake animation + rotating witty hints:
  - Attempt 1: *"Hint: Think back to September..."*
  - Attempt 2: *"Starts with 09, ends with a very good decision."*
  - Tap "Need a hint?": Reveals a tiny clue card.
- **Unlock Transition:** Padlock clicks open, screen softly dissolves into the Birthday Cake Intro.

---

### Gate 2: Interactive "Blow Out the Candles" Intro
**What she sees:**
- A charming custom-illustrated pink-frosted birthday cake in the center of a warm dimmed screen, with flickering golden flames on the candles.
- Text above: *"Before anything else... make a birthday wish."*

**How it works:**
- **Two Ways to Blow Out the Candles (Zero-Friction Fallback):**
  1. **Microphone Blow Detection (Optional button):** *"Enable Mic & Blow"* — uses the browser Web Audio API to detect a gentle puff of air into her phone mic.
  2. **Tap / Hold Fallback (Always visible):** *"Tap the candles to blow them out"* — so even if mic permissions are blocked on iOS/Android in-app browsers (like Messenger or IG), it works effortlessly on the first tap.
- **The Reveal:** Flames puff into tiny wisps of smoke, soft pink & gold confetti bursts across the screen, the background brightens to Blush Cream, and the main page smoothly unlocks below.

---

### Persistent Top Bar: Cozy Music Toggle & Progress Pill
**What stays gently docked at the top:**
- A minimal floating glassmorphic pill in the top-right corner:
  - Spinning mini vinyl/cassette icon + song title marquee + **Play / Pause** toggle.
  - **Skippable Pink Intro Cover:** Slides in gently with a soft pink shimmer cover (*"A little melody for you"*) and a **Skip** button so she can reveal the player controls immediately without interrupting playback.
  - Starts paused until she unlocks or blows out the candles (respecting mobile browser audio rules), with an optional gentle fade-in when confetti pops.
  - Uses a relative local `.mp3` file (`./assets/audio/bgm.mp3`) so it works both offline locally and on Vercel without buffering or CORS issues.

---

### Section 1: Hero Greeting ("Happy Birthday, RN")
**Visual Output:**
- Soft editorial hero header with your #1 favorite portrait/photo of her framed in a tilted Polaroid with a pink washi-tape strip at the top.
- Badge pill: `DECEMBER 16, 2026`
- Headline: *"Happy Birthday, [Chloe / Zia]!"*
- Subtext: A short, warm 2–3 sentence opener setting the tone—celebrating her birthday, her big year becoming a Registered Nurse, and a gentle invitation to scroll down at her own pace.
- Live subtle counter pill: *"274 days since March 17  •  106 days of courting you"* (auto-calculated accurately for Dec 16).

---

### Section 2: Polaroid Scrapbook Timeline (`March 17 → Dec 16`)
**Visual Output:**
- Styled like a cozy cork/linen pinboard with a soft dashed ribbon connecting each milestone vertically on mobile and alternating left/right on desktop.
- Each card looks like an instant Polaroid photo with:
  - Your actual photo inside (`aspect-[4/5]` or square Polaroid crop)
  - Date stamp in the corner
  - Handwritten-style title & short witty caption underneath
  - Tap-to-zoom lightbox + optional flip-card back note ("Behind the photo" memory)

**Planned Milestone Cards:**
1. **March 17, 2026 — Where It Started**
   - *Vibe:* First conversations / talking stage kickoff.
2. **Getting to Know You (Spring–Summer 2026)**
   - *Vibe:* Late chats, discovering her sleeping early habits, playful *putot* teasing.
3. **September 1, 2026 — Officially Courting**
   - *Vibe:* The day she allowed courtship—a core milestone card highlighted with a rose-gold border, featuring a **tiny strawberry/plush corner sticker** and a back-of-Polaroid memory note referencing the **Miniso Lotso hugging bear** you gave her on September 1st.
4. **RN Board Exam & Oath-Taking — "Registered Nurse!"**
   - *Vibe:* Celebrating her hard work, sleepless review nights paying off, and wearing her pin/oath-taking pride.
5. **Ketkai Hangouts & Food Trips**
   - *Vibe:* Casual dates, walking around Ketkai, candid laughs, everyday comfort together.
6. **December 16, 2026 — Your Day Today**
   - *Vibe:* Present-day birthday card leading into her interactive gifts below.

---

### Section 3: Clickable "Open When..." Digital Envelopes
**Visual Output:**
- A 2x3 (desktop) or single/2-column (mobile) grid of pastel pink envelopes, each sealed with a custom rose wax emblem and labeled in handwritten script.
- When tapped:
  - The envelope flap animates open in 3D CSS, and a stationery letter slides out into a cozy reading modal.
  - Includes a subtle *"Read ✓"* stamp badge on envelopes she has already opened (saved in `localStorage` so she remembers which ones she checked).

**Planned Envelopes (Customizable):**
1. *Open when it's December 16 (Read this first!)*
2. *Open when you're drained after a long duty, RN*
3. *Open when you're overthinking late at night*
4. *Open when you fall asleep before saying goodnight*
5. *Open when you want to remember why I admire you*
6. *Open when you need a quick laugh*

---

### Section 4: HTML5 Canvas "Scratch-Off" Date Coupons
**Visual Output:**
- Section header: *"Birthday Perks — Scratch with your finger to claim"*
- 3 to 4 ticket-styled perforated pink & gold cards covered in a shimmery rose-gold/silver HTML5 `<canvas>` foil layer.

**How it works:**
- Supports smooth touch (`PointerEvents`) on mobile without scrolling the page accidentally while scratching.
- Once she scratches ~55% of a card, the remaining foil sparkles away automatically to cleanly reveal the perk underneath, plus a **"Claim / Screenshot Coupon"** badge with a serial code like `BDAY-RN-01`.

**Planned Perks:**
1. **1x Free Coffee Run** — *"Strictly NO 50/50 allowed. Your drink, your pastry, my treat."*
2. **1x Guilt-Free Food Trip** — *"Pick the spot (Ketkai or anywhere you're craving). Zero bill-splitting negotiations."*
3. **1x Post-Duty Rescue Kit** — *"Comfort food delivery or quiet hangout whenever hospital shift drains your battery."*
4. **1x Wildcard Day** — *"Your rules, your pace, even if it ends with you passing out early."*

---

### Section 5: Digital Bouquet Finale & Grounded Birthday Letter
**Visual Output:**
- Closes the page slowly and warmly so the ending lingers.
- **Interactive Pink Bouquet:** An illustrated or pixel/vector bouquet of pink tulips, peonies, and baby's breath wrapped in kraft/blush paper with a satin ribbon. Tapping individual flowers pops up tiny 1-line affirmations (e.g., *"Proud of the RN you became"*, *"Still my favorite person to annoy"*).
- **The Final Grounded Birthday Wish:**
  - Formatted on clean cream letter paper with subtle ruled lines.
  - Celebrates her year—passing the boards, taking her oath, handling everything with grit—and expresses genuine gratitude for March 17, September 1, and whatever comes next at a comfortable, unhurried pace.
- **NEW — Miniso Lotso Hugging Bear Cutout Character (Finale Companion + Sept 1 Callback):**
  - **Why this placement works best:** Putting a **die-cut scrapbook cutout** of the **Lotso hugging teddy bear** right at the **bottom-right corner of the Final Birthday Letter (leading into the finale sign-off)** acts as a warm emotional callback to **September 1st** without cluttering the earlier photo sections—while a tiny matching strawberry badge on the **September 1st Polaroid** foreshadows it!
  - **Visual Style ("Scrapbook Paper Cutout"):**
    - Styled like a real **thick white-bordered die-cut vinyl/paper sticker** (`#FFFFFF` cutline contour + soft stationery drop shadow + slight `-4deg` tilt) so it blends naturally into the strawberry-milk pink scrapbook theme.
    - Warm strawberry-rose plush bear silhouette with cream belly & muzzle, round berry nose, expressive eyebrows, wide-open **hugging arms**, and a tiny strawberry detail.
    - **Optional Real Cutout Swap:** Supports dropping a transparent PNG cutout photo of her actual Miniso Lotso plush (`./assets/photos/lotso-cutout.png`) in `content.js`, automatically applying the white paper cutout border around your PNG—while shipping with a ready-made custom illustrated Lotso hugging cutout out of the box!
  - **Interactive "Bear Hug" Easter Egg:**
    - Resting beside a handwritten caption tag: *"P.S. Somebody from September 1st came to give you a birthday hug."*
    - **Tap / Click Interaction:** Tapping the Lotso cutout triggers a cozy **squeeze-hug bounce animation**, floats a tiny burst of strawberry-pink hearts, and cycles through cute speech-bubble notes (editable in `content.js`):
      1. *"September 1st Miniso Lotso reporting for December 16 hug duty!"*
      2. *"Sending one big post-duty bear hug for my favorite RN."*
      3. *"Zero 50/50 on bear hugs either — unlimited free refills!"*
- **Replay / Keep Buttons at Footer:**
  - *"Relight the Birthday Candles"* (lets her replay the intro anytime, with smooth crossfade page transitions)
  - *"Lock Diary Again"*
  - *"Reset Envelopes & Scratch Cards"* (handy while testing in November/December)

---

## 4. Technical Architecture — Pure `.html` Static Site (Local + Zero-Config Vercel)

To make sure you can **test locally just by opening `index.html` in any browser (or VS Code Live Server)** AND **deploy straight to Vercel with zero build errors or frameworks required**, the deliverable will be built with **pure Vanilla HTML5, CSS3, and JavaScript** using clean relative paths (`./`).

*(Note: Inside this Figma Make workspace, we will also mirror/serve the exact standalone `.html` experience in the live preview so you can test it right here AND download/push the pure `.html` folder straight to GitHub/Vercel!)*

### Portable Static Folder Structure (`public/birthday-site/`)
```text
public/birthday-site/             # Ready to open locally or deploy straight to Vercel
├── index.html                    # Main standalone webpage (all sections, modals, & semantic markup)
├── content.js                    # ★ EDIT THIS ONLY: All names, PINs, letters, Lotso lines & photo paths!
├── styles.css                    # Soft pink theme, smooth page transitions, 3D envelopes & cutout styling
├── app.js                        # Keypad, mic/tap candle blow, skippable music intro, scratch cards & Lotso hug
├── assets/
│   ├── audio/
│   │   └── bgm.mp3               # Your chosen chill song
│   └── photos/
│       ├── hero.jpg              # Main birthday portrait
│       ├── march-17.jpg          # March 17 memory
│       ├── early-sleep.jpg       # Passing out early / talking stage memory
│       ├── sept-01.jpg           # September 1 courtship + Miniso Lotso gift memory
│       ├── rn-oath.jpg           # RN board exam / Oath-taking photo
│       ├── ketkai.jpg            # Ketkai hangouts & candid moments
│       ├── dec-16.jpg            # December 16 birthday photo
│       └── lotso-cutout.png      # (Optional) Transparent cutout photo of her real Miniso Lotso bear!
└── vercel.json                   # Optional clean headers / private caching config for Vercel
```

### Why Pure `.html` + `js/content.js` Is Ideal for Your Workflow
1. **Works Offline Locally (`file://` or Live Server):**
   - No `npm install`, no Node.js version headaches, and no build step required on your laptop. Double-clicking `index.html` or opening it with VS Code **Live Server** runs everything immediately.
   - *(Note on Phone Mic Testing)*: Browser security only allows microphone access on `http://localhost` (like VS Code Live Server) or `https://` (your Vercel URL). If opened via raw `file://`, the **Tap-to-Blow Candles** button still works 100% seamlessly!
2. **One-File Personalization (`js/content.js`):**
   - Uses a standard global `window.BIRTHDAY_CONFIG = { ... }` script loaded before `app.js` (not ES module imports, which block `file://` in Chrome). That means you can edit captions, inside jokes, letters, and photo filenames in Notepad or VS Code and hit Refresh (`F5`) to see changes instantly.
3. **Effortless Vercel Deployment (2 Ways):**
   - **Option A (GitHub → Vercel):** Push the folder to a private GitHub repo → Import in Vercel → Framework Preset: **Other (Static HTML)** → Click **Deploy**. Every time you swap a photo or tweak a letter in November/December and `git push`, Vercel updates the live link in ~5 seconds.
   - **Option B (Vercel CLI / Drag & Drop):** Run `npx vercel` inside the folder from your terminal—zero build configuration needed.

---

## 5. Privacy & Polish Details We Will Include

1. **Messenger / iMessage / IG Link Preview (`index.html` `<head>` Meta Tags):**
   - Custom title like `"A Special Delivery for Dec 16"` + OpenGraph preview tags + `<meta name="robots" content="noindex, nofollow">` so Google never indexes her personal photos even after deploying on Vercel.
2. **In-App Browser Resilience:**
   - Tested layout rules (`100dvh`, touch-action locks on scratch cards, tap fallbacks for audio/mic) so opening the link directly inside Messenger, Instagram, or Safari on iPhone/Android feels native and glitch-free.
3. **Photo Placeholder Mode While You Gather Pics:**
   - We can build the entire site right now with styled Polaroid placeholders so you can drop your real `.jpg`/`.png` photos in one by one over the coming weeks.

---

## 6. Status

- **Built:** Lotso die-cut hugging bear beside the final letter (continuous idle breathing, blink, ear perk, and original welcoming paw motion; clicking raises his arms high with closed smiling eyes for ~2.8s while waiting for a hug, then glides smoothly back to idle), plus the strawberry sticker and Miniso mention on the September 1 Polaroid.
- **Detailed Bear Animation Spec:** See **`LOTSO_BEAR_ANIMATION_SPEC.md`** for the full 3-phase state machine, SVG rig layers, and timing controls.
- **Edit:** the `lotso` block (`hugHoldMs`, `lines`, `caption`) and the `sept-01` entry in `content.js`.
- **Real plush photo:** save a transparent PNG as `assets/photos/lotso-cutout.png` and set `lotso.stickerImage` to `"./assets/photos/lotso-cutout.png"`.

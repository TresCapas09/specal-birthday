# Integration Guide: Merging `Downloads` Updates into `public/birthday-site/`

This document compares the downloaded files:
- `C:\Users\Asus\Downloads\app.js`
- `C:\Users\Asus\Downloads\styles.css`

against the current project files:
- `d:\Birthday Celeb\public\birthday-site\app.js`
- `d:\Birthday Celeb\public\birthday-site\styles.css`

and provides exact, step-by-step instructions to integrate the new features without losing any existing functionality.

---

> [!CAUTION]
> **Do NOT blindly copy/overwrite `public/birthday-site/app.js` or `public/birthday-site/styles.css` with the files from `Downloads`.**
>
> The `Downloads` files are built from an older base that **omits 4 features already present in this repo**:
> 1. **Debug / Gate Switches** (`C.gates.pinCode` & `C.gates.candles` in `content.js` + `app.js`)
> 2. **Multi-Photo Polaroid Carousel** (`t.images[]`, `‹` / `›` buttons, `ArrowLeft` / `ArrowRight` keys, and `1 / N` counter in `app.js` + `styles.css`)
> 3. **Tall Phone Screenshot Handling & Multi-Paragraph Line Breaks** (`naturalHeight / naturalWidth > 1.8` blurred backdrop + `white-space: pre-line` for `\n\n` in `backNote`)
> 4. **Global Scrollbar Hiding** (`* { scrollbar-width: none; ... }` in `styles.css`)

---

## 1. Full Side-by-Side Comparison

### A. `app.js` Comparison (`886` lines current vs `849` lines in `Downloads`)

| Area | Current (`public/birthday-site/app.js`) | `Downloads\app.js` | Integration Action |
| --- | --- | --- | --- |
| **1. Gate Config Flags** | **L167–168:** Defines `pinGateEnabled` and `candleGateEnabled` from `C.gates`. | **Removed.** No `C.gates` flags exist. | **KEEP** current L167–168. |
| **2. PIN Unlock Transition** | **L298–301 (`checkPin`):** Checks `if (candleGateEnabled) toCandles(); else { Music.show(); transitionPage(lockEl, mainEl); }`. | **L295:** Always calls `toCandles()`. | **KEEP** current L298–301. |
| **3. Candle Initialization** | **L340–355 (`prepareCandles` + `toCandles`):** Splits DOM prep (`prepareCandles()`) from `transitionPage()` so startup can show `#candles` directly when `pinCode: false` & `candles: true`. | **L334–346:** Single combined `toCandles()` function. | **KEEP** current L340–355. |
| **4. Timeline Lightbox (`openLightbox`)** | **L488–543:**<br>• Supports `t.images[]` carousel (`‹` / `›` buttons, `ArrowLeft`/`ArrowRight`, `• 1 / N` counter, cleanup callback in `openModal`).<br>• Supports tall screenshot detection (`naturalHeight / naturalWidth > 1.8`) over a blurred backdrop.<br>• Supports `\n\n` via `white-space: pre-line`.<br>• **Older flip UI:** Toggles `ph.hidden = !front`, appends a hardcoded `STRAWBERRY` SVG to `.note.back`, and opens with `cls = ""`. | **L479–522:**<br>• **New 3D Flip Card:** Uses `.flip-stage`, `.flip-card`, `.flip-front`, `.flip-back` with CSS `rotateY(180deg)` animation.<br>• **New Stationery Back Sheet:** `.memory-note-sheet` with `.memory-note-header`, `.memory-note-date`, `.lb-title`, `.memory-note-stamp` (dynamic `TIMELINE_STICKERS[t.sticker] || ICON.heart`), `.memory-note-copy`, and `.memory-note-signoff` (`"For Zia, with love"`).<br>• **New Accessibility:** Passes `"timeline-modal"` to `openModal`, adds `<h2 class="diary-sr-only">` for `aria-labelledby`, toggles `aria-hidden` on front/back faces, hides flip SVG icon from screen readers, and adds `role="status"` live text.<br>• **Image Error Fallback:** Uses `diaryPhoto(t.image, t.title)` (which replaces broken images with an SVG placeholder).<br>• **Missing:** Only reads single `t.image` (ignores `t.images[]`), drops tall screenshot backdrop, and drops `white-space: pre-line`. | **MERGE** `Downloads` 3D flip card + stationery sheet + accessibility into current `openLightbox`, while preserving `t.images[]`, tall screenshot backdrop, `onKey` cleanup, and `\n\n` line breaks. |
| **5. Startup Gate Bypass** | **L856–871:** `if (!pinGateEnabled) { ... }` skips `#lock` (and `#candles` if `candleGateEnabled` is `false`). | **Removed.** Always starts on `#lock`. | **KEEP** current L856–871. |

---

### B. `styles.css` Comparison (`475` lines current vs `511` lines in `Downloads`)

| Area | Current (`public/birthday-site/styles.css`) | `Downloads\styles.css` | Integration Action |
| --- | --- | --- | --- |
| **1. Scrollbar Hiding** | **L23–25:**<br>`* { scrollbar-width: none; -ms-overflow-style: none; }`<br>`*::-webkit-scrollbar { display: none; }` | **Removed.** Default browser scrollbars are shown. | **KEEP** current L23–25 (unless you intentionally want visible scrollbars). |
| **2. Lightbox Photo & Carousel Buttons** | **L309–320:**<br>• `.lightbox .ph { position: relative; }`<br>• `.lightbox .lb-nav`, `.lightbox .lb-nav:hover`, `.lightbox .lb-prev`, `.lightbox .lb-next` | **Removed.** | **KEEP** current L309–320 so multi-photo `‹` / `›` buttons and tall-screenshot blurred backdrops continue to position correctly. |
| **3. Flip Button Alignment** | **L324:** `.lightbox .flipbtn { margin: 0 auto 1rem; display: flex; justify-content: center; align-items: center; position: relative; left: 43px; }` *(had a `left: 43px` offset)* | **L308:** `.lightbox .flipbtn { margin: 0 auto 1rem; display: flex; }` *(cleanly centered)* | **TAKE** `Downloads` L308. |
| **4. 3D Flip Card & Stationery Sheet** | **L325:** Only `.lightbox .back { background: repeating-linear-gradient(...); }` | **L309–361:**<br>• `.timeline-modal .modal-close { width: 44px; height: 44px; }`<br>• `.lightbox .flip-stage`, `.flip-card`, `.flip-card.is-flipped`, `.flip-face`, `.flip-front`, `.flip-front .ph svg`, `.flip-back`<br>• `.memory-note-sheet`, `.memory-note-header`, `.memory-note-date`, `.memory-note-header .lb-title`, `.memory-note-stamp`, `.memory-note-stamp svg`, `.lightbox .memory-note-copy`, `.memory-note-signoff`<br>• `@media (prefers-reduced-motion: reduce)` for `.timeline-modal, .lightbox .flip-card` | **TAKE** `Downloads` L309–361, and **ADD** `white-space: pre-line;` to `.lightbox .note` (or `.lightbox .memory-note-copy`) so `\n\n` in `content.js` still renders line breaks. |

---

## 2. Step-by-Step Integration Instructions

Follow these two parts in order. No changes to `index.html` or `content.js` are required.

---

### Part 1: Update `public/birthday-site/app.js`

#### Step 1.1 — Verify you do NOT touch the Gate / Debug code
Leave these existing blocks in `public/birthday-site/app.js` **exactly as they are**:
- **Lines 167–168:** `pinGateEnabled` and `candleGateEnabled`
- **Lines 298–301:** `checkPin()` branching on `candleGateEnabled`
- **Lines 340–355:** `prepareCandles()` and `toCandles()`
- **Lines 856–871:** `if (!pinGateEnabled)` startup gate-skipping block

#### Step 1.2 — Replace ONLY `openLightbox(t)` (Lines 488–543)
In `public/birthday-site/app.js`, replace lines **488–543** (the entire `function openLightbox(t) { ... }` function) with the merged version below.

**Why this merged version handles all edge cases:**
1. Uses the new 3D `.flip-stage` / `.flip-card` / `.flip-front` / `.flip-back` DOM and `.memory-note-sheet` stationery layout from `Downloads\app.js`.
2. Keeps `t.images[]` carousel support (`prevBtn`, `nextBtn`, `ArrowLeft`/`ArrowRight`, `• 1 / N` counter, and `onKey` cleanup passed as the 3rd argument to `openModal`).
3. Keeps tall phone screenshot detection (`naturalHeight / naturalWidth > 1.8`) **and** image error fallback SVG inside `.ph` without using `image.replaceWith(...)` (which would break switching to another photo in `t.images[]`).
4. Sets `frontFace.inert` / `backFace.inert` alongside `aria-hidden` so `‹` / `›` buttons on the front face cannot be clicked or tabbed to while viewing the back note.
5. Uses `TIMELINE_STICKERS[t.sticker] || ICON.heart` for the stamp on the back note sheet (replacing the old hardcoded `STRAWBERRY`).

```js
  function openLightbox(t) {
    var photos = Array.isArray(t.images) && t.images.length ? t.images : [t.image];
    var index = 0, front = true;
    var hasNav = photos.length > 1;

    var img = el("img", { src: photos[0], alt: t.title, decoding: "async" });
    // Phone screenshots (taller than 16:9) show whole over a blurred, cropped copy; other photos keep the CSS square crop.
    var backdrop = el("img", { alt: "", "aria-hidden": "true", style: "position:absolute;inset:0;filter:blur(16px);transform:scale(1.15);display:none" });
    var fallback = svg(
      '<svg viewBox="0 0 240 200" role="img" aria-label="Memory photo unavailable">' +
      '<rect width="240" height="200" fill="#fcebf1"/>' +
      '<path d="M75 130l30-35 24 25 20-20 32 36H65" fill="#e8adc3"/>' +
      '<circle cx="157" cy="66" r="16" fill="#d9b072"/></svg>'
    );
    fallback.style.display = "none";

    img.addEventListener("load", function () {
      fallback.style.display = "none";
      img.style.display = "";
      var tall = img.naturalHeight / img.naturalWidth > 1.8;
      img.style.objectFit = tall ? "contain" : "";
      img.style.position = tall ? "relative" : ""; // paints above the backdrop
      backdrop.style.display = tall ? "" : "none";
      if (tall) backdrop.src = img.src;
    });
    img.addEventListener("error", function () {
      backdrop.style.display = "none";
      img.style.display = "none";
      fallback.style.display = "";
    });

    var prevBtn = el("button", { class: "lb-nav lb-prev", type: "button", "aria-label": "Previous photo", text: "‹" });
    var nextBtn = el("button", { class: "lb-nav lb-next", type: "button", "aria-label": "Next photo", text: "›" });
    prevBtn.hidden = !hasNav; nextBtn.hidden = !hasNav;

    var ph = el("div", { class: "ph" }, [backdrop, img, fallback, prevBtn, nextBtn]);
    var dateEl = el("div", { class: "lb-date" });
    var flipLabel = document.createTextNode("Flip over to read the back");
    var flip = el("button", { class: "btn ghost flipbtn", type: "button" }, [svg(ICON.flip), flipLabel]);
    flip.firstChild.setAttribute("aria-hidden", "true");

    var frontFace = el("figure", { class: "polaroid flip-face flip-front" }, [
      el("span", { class: "tape" }),
      ph,
      el("figcaption", {}, [
        dateEl,
        el("p", { class: "lb-title", text: t.title }),
        el("div", { class: "note", text: t.caption })
      ])
    ]);

    var backFace = el("div", { class: "polaroid flip-face flip-back", "aria-hidden": "true" }, [
      el("div", { class: "memory-note-sheet" }, [
        el("header", { class: "memory-note-header" }, [
          el("div", {}, [
            el("p", { class: "memory-note-date", text: t.date }),
            el("p", { class: "lb-title", text: t.title })
          ]),
          el("span", { class: "memory-note-stamp", "aria-hidden": "true" }, [
            svg(TIMELINE_STICKERS[t.sticker] || ICON.heart)
          ])
        ]),
        el("p", { class: "note memory-note-copy", text: t.backNote }),
        el("span", { class: "memory-note-signoff", text: "For Zia, with love" })
      ])
    ]);
    backFace.inert = true;

    var card = el("div", { class: "flip-card" }, [frontFace, backFace]);
    var status = el("span", { class: "diary-sr-only", role: "status" });

    function syncFlip(announce) {
      card.classList.toggle("is-flipped", !front);
      frontFace.setAttribute("aria-hidden", String(!front));
      backFace.setAttribute("aria-hidden", String(front));
      frontFace.inert = !front;
      backFace.inert = front;
      flipLabel.textContent = front ? "Flip over to read the back" : "Flip back to the photo";
      if (announce) {
        status.textContent = front ? "Photo side showing." : "Back of the photo: " + t.backNote;
      }
    }

    function render(nextIdx) {
      index = (nextIdx + photos.length) % photos.length;
      front = true;
      fallback.style.display = "none";
      img.style.display = "";
      img.style.objectFit = "";
      img.style.position = "";
      backdrop.style.display = "none";
      img.src = photos[index];
      img.alt = t.title + (hasNav ? " (" + (index + 1) + " of " + photos.length + ")" : "");
      dateEl.textContent = t.date + (hasNav ? " • " + (index + 1) + " / " + photos.length : "");
      syncFlip(false);
    }

    flip.addEventListener("click", function () {
      front = !front;
      syncFlip(true);
    });
    prevBtn.addEventListener("click", function (e) { e.stopPropagation(); render(index - 1); });
    nextBtn.addEventListener("click", function (e) { e.stopPropagation(); render(index + 1); });

    function onKey(e) {
      if (!hasNav || !front) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); render(index - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); render(index + 1); }
    }
    document.addEventListener("keydown", onKey);
    render(0);

    openModal(el("div", { class: "lightbox" }, [
      el("h2", { class: "diary-sr-only", text: t.title }),
      el("div", { class: "flip-stage" }, [card]), flip, status
    ]), "timeline-modal", function () {
      document.removeEventListener("keydown", onKey);
    });
  }
```

> [!NOTE]
> `openModal` (lines 425–442 in `app.js`) already supports the 3rd `cleanup` parameter (`openModal(content, cls, cleanup)`), so passing `"timeline-modal"` and the `onKey` removal callback works out of the box.

---

### Part 2: Update `public/birthday-site/styles.css`

#### Step 2.1 — Keep Scrollbar Hiding (Lines 23–25)
Leave lines **23–25** in `public/birthday-site/styles.css` untouched:
```css
/* Hide scrollbars visually while keeping scrolling functional */
* { scrollbar-width: none; -ms-overflow-style: none; }
*::-webkit-scrollbar { display: none; }
```

#### Step 2.2 — Update the Lightbox / Modal Block (Lines 308–326)
In `public/birthday-site/styles.css`, **keep** lines **308–323** (`.lightbox .polaroid`, `.lightbox .ph`, `.lightbox .lb-nav*`, `.lightbox .note`, `.lightbox .lb-title`, `.lightbox .lb-date`) and **replace lines 324–325** (`.lightbox .flipbtn` and `.lightbox .back`) with the balanced 3D flip & stationery rules below.

**Key fixes included in this CSS block (explained with exact numbers in Section 3 below):**
- Adds `white-space: pre-line;` on `.lightbox .note` so `\n\n` breaks in `content.js` render properly.
- Decouples `.flip-back` from Grid row sizing (`position: absolute; inset: 0;`) so long `backNote` text **never** stretches the front Polaroid with blank white space.
- Tunes `.memory-note-copy` to `line-height: 28px` and adds `overflow-y: auto; background-attachment: local;` so all 5 current memories fit cleanly without scrolling on desktop, while any longer note scrolls smoothly in sync with the ruled paper lines.
- Includes an **in-place post-twirl stationery reveal** on `.memory-note-sheet` (`transform` + `opacity` after `440ms`) that gives a subtle unfolding feel without jumping the modal or breaking `preserve-3d`.

**Exact replacement for the `.lightbox` / `@media (prefers-reduced-motion: reduce)` modal block:**

```css
.lightbox .polaroid { width: 100%; transform: rotate(0); padding-bottom: 0.4rem; }
.lightbox .ph { position: relative; }
.lightbox .lb-nav {
  position: absolute; top: 50%; transform: translateY(-50%); z-index: 2;
  width: 40px; height: 40px; border-radius: 50%;
  background: rgba(255, 247, 249, 0.88); color: var(--ink);
  box-shadow: var(--shadow-card); display: grid; place-items: center;
  font-size: 1.5rem; line-height: 1; font-weight: 600;
  transition: transform 0.15s ease, background 0.15s ease;
}
.lightbox .lb-nav:hover { background: var(--paper); transform: translateY(-50%) scale(1.08); }
.lightbox .lb-prev { left: 10px; }
.lightbox .lb-next { right: 10px; }
.lightbox .note { font-family: var(--hand); font-size: 1.45rem; line-height: 1.25; padding: 1rem 0.75rem 1.2rem; color: var(--ink); white-space: pre-line; }
.lightbox .lb-title { font-family: var(--serif); font-size: 1.25rem; font-weight: 600; margin: 0; }
.lightbox .lb-date { font-size: 0.72rem; letter-spacing: 0.16em; color: var(--rose-deep); font-weight: 700; text-transform: uppercase; }
.lightbox .flipbtn { margin: 0 auto 1rem; display: flex; }
.timeline-modal .modal-close { width: 44px; height: 44px; }
.lightbox .flip-stage { perspective: 1100px; margin-bottom: 14px; }
.lightbox .flip-card {
  position: relative;
  display: grid;
  transform-style: preserve-3d;
  transition: transform 720ms cubic-bezier(.55,.08,.24,1);
}
.lightbox .flip-card.is-flipped { transform: rotateY(180deg); }
.lightbox .flip-face {
  grid-area: 1 / 1; margin: 0; min-width: 0;
  -webkit-backface-visibility: hidden; backface-visibility: hidden;
  transition: none;
}
.lightbox .flip-front { transform: rotateY(0deg); }
.lightbox .flip-front .ph svg { width: 100%; height: 100%; display: block; }
/* Decouple back height from Grid so long backNotes never stretch the front Polaroid */
.lightbox .flip-back {
  position: absolute; inset: 0;
  display: grid; grid-template-rows: minmax(0, 1fr);
  padding: clamp(9px, 3vw, 16px);
  background: #fffaf5;
  transform: rotateY(180deg);
}
.memory-note-sheet {
  display: flex; flex-direction: column; min-height: 0; height: 100%;
  gap: clamp(10px, 2.5vw, 14px);
  padding: clamp(12px, 3.5vw, 20px);
  border: 1px solid #eac5d0; border-radius: 3px;
  background: radial-gradient(ellipse at top right, #fce3eb, transparent 65%), #fff8f4;
  transform-origin: top center;
  opacity: 0;
  transform: scaleY(0.88);
  transition: transform 220ms ease 0ms, opacity 180ms ease 0ms;
}
.lightbox .flip-card.is-flipped .memory-note-sheet {
  opacity: 1;
  transform: scaleY(1);
  transition: transform 360ms cubic-bezier(.22, 1, .36, 1) 440ms, opacity 260ms ease 440ms;
}
.memory-note-header {
  display: grid; grid-template-columns: minmax(0, 1fr) 48px; align-items: start; gap: 12px;
  padding-bottom: 10px; border-bottom: 1px dashed #cf9aab;
}
.memory-note-date {
  margin: 0 0 4px; font-size: 13px; font-weight: 700; color: #81445a;
}
.memory-note-header .lb-title { line-height: 1.18; }
.memory-note-stamp {
  display: grid; place-items: center; width: 48px; height: 54px;
  border: 2px dotted #b16b84; background: #fff9f7; color: #b84268;
  transform: rotate(7deg);
}
.memory-note-stamp svg { width: 30px; height: 34px; }
.lightbox .memory-note-copy {
  flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain;
  margin: 0; padding: 0;
  font-size: clamp(1.15rem, 3.8vw, 1.38rem); line-height: 28px;
  background: repeating-linear-gradient(transparent 0 27px, #edccd6 27px 28px);
  background-attachment: local;
  overflow-wrap: anywhere;
}
.memory-note-signoff {
  flex: none; margin-top: auto; align-self: flex-end;
  font: 600 1.3rem var(--hand); color: #81445a;
}
@media (prefers-reduced-motion: reduce) {
  .timeline-modal, .lightbox .flip-card, .memory-note-sheet { animation: none; transition: none; }
}
```

---

## 3. Why the Front Polaroid Looked Imbalanced & Proof on the "Flip → Fold/Unfold" Idea

### 3.1 Numerical Proof of Why the Front White Space Appeared

In the `Downloads/styles.css` layout:
```css
.lightbox .flip-card { display: grid; }
.lightbox .flip-face { grid-area: 1 / 1; }
```
Because both `.flip-front` and `.flip-back` share `grid-area: 1 / 1`, CSS Grid sizes the card's row height to `max(height(front), height(back))` and stretches the shorter face to match.

Measuring the exact box dimensions from `styles.css` (`26rem` = `416px` card width) and `content.js`:

1. **Front Polaroid natural height (`.flip-front`):**
   - `12px` top padding + `392px` square photo (`416 - 24 = 392px`) + `33.6px` `figcaption` padding + `~18.4px` `.lb-date` + `~32px` `.lb-title` + `~87px` (3-line caption at `29px`/line) + `35.2px` `.note` vertical padding + `6.4px` `.lightbox .polaroid` bottom padding = **`~617px`**.
2. **Back Stationery natural height (`.flip-back` at `1.65rem` / `32px` line-height):**
   - Fixed chrome = `32px` (`.flip-back` padding) + `2px` (sheet border) + `56px` (sheet padding) + `48px` (2 flex gaps) + `~78px` (header) + `~35px` (signoff) = **`~251px`**.
   - **Card 1 (`march-17` — *"Where It All Started"*):** `backNote` is `233` chars (~`8` lines × `32px` = `256px`). Total = `251 + 256` = **`~507px`**.
     - Since `507px < 617px`, the front wins (`617px`) → **0px extra white space**.
   - **Card 2 (`getting-to-know` — *"Late Replies & Review SZN"*):** `backNote` is `483` chars + `\n\n` (~`17` lines × `32px` = `544px`). Total = `251 + 544` = **`~795px`**.
     - Since `795px > 617px`, CSS Grid stretches `.flip-front` to `795px` → **`795 - 617 = ~178px` of empty white chin** on the front Polaroid.

---

### 3.2 Proof: Why a Layout-Expanding "Flip (Twirl) → Fold/Unfold" Animation Does NOT Work Cleanly

If you try to keep the front at `617px`, perform the `720ms` `rotateY(180deg)` twirl, and *then* unfold the card outward to `795px`, **4 mechanical & CSS-spec failures occur**:

1. **Proof #1 — CSS 3D `transform` (`scaleY` / `rotateX`) does NOT change Grid layout height:**
   - CSS Grid calculates row height from the **untransformed** box (`795px`), not the visual transformed size.
   - Even if `.flip-back` starts folded in half (`transform: scaleY(0.5)` or `rotateX(-90deg)`), its layout height is **still `795px`**, so `.flip-front` **still** renders with the `178px` dead white chin before you even click Flip.
2. **Proof #2 — Collapsing layout height with `overflow: hidden` breaks `transform-style: preserve-3d`:**
   - To make `.flip-back` occupy `<= 617px` before unfolding and `795px` after, you must clip its overflow (`overflow: hidden`) while animating `height`, `max-height`, or `grid-template-rows`.
   - Under the **CSS Transforms Level 2 specification (Grouping Properties)**, any `overflow` value other than `visible` forces `transform-style: preserve-3d` on that element (or 3D layers passing through it) to compute to **`flat`**.
   - Result: either the 3D `rotateY(180deg)` flip loses 3D depth / `backface-visibility: hidden` bleeds through, or the unfold is clipped mid-twirl.
3. **Proof #3 — Expanding height post-twirl causes an `~89px` button jump & viewport overflow:**
   - On the front (`617px` card + `14px` gap + `44px` button + `32px` modal padding), total modal height is **`~707px`** — fitting comfortably inside standard `768px`–`800px` laptop/phone screens.
   - Unfolding to `795px` increases total modal height to **`~885px`** (`+178px`), exceeding a `768px` screen by **`117px`**.
   - Because `.modal` uses `place-items: center`, expanding `+178px` pushes the top of the card **upward by `~89px`** (clipping the `×` button / tape near the top edge on smaller screens) and pushes the `"Flip back to the photo"` button **downward by `~89px`**, moving the button right out from under the user's cursor/thumb while forcing 60fps layout reflow.
4. **Proof #4 — A real `overflow: visible` 3D paper-crease flap (`rotateX`) slices text and collides with the Flip button:**
   - Only `2` of the `5` timeline cards (`getting-to-know` at `~795px` and `sept-01` at `~634px`) even exceed `617px`; the other `3` (`~410px–507px`) are shorter than the front.
   - Splitting a single dynamic `t.backNote` string across two separate DOM halves (upper card + lower hinged flap) cannot align cleanly at a fixed pixel crease without risking slicing a `32px` line of handwriting horizontally in half.
   - Even if split cleanly, an `overflow: visible` flap swinging `178px` below `.flip-stage` collides directly with and covers the `"Flip back to the photo"` button sitting only **`14px`** below `.flip-stage`.

---

### 3.3 Why the Solution in Step 2.2 Works (With Numbers)

Instead of stretching the card or expanding the modal outward, Step 2.2 fixes the root cause in **3 parts**:

1. **Zero-chin front Polaroid (`position: absolute; inset: 0;` on `.flip-back`):**
   - `.flip-front` alone sets `.flip-card` height (`~617px`), and `.flip-back` matches it to the exact pixel (`617px × 416px`) on every card.
   - Dead white space on the front Polaroid drops from **`178px` → `0px`**.
2. **All 5 current cards fit without scrolling (`28px` ruled-line scale):**
   - Reducing `.memory-note-sheet` padding/gaps and `.memory-note-copy` to `clamp(1.15rem, 3.8vw, 1.38rem)` / `28px` line-height lowers fixed back chrome from `~251px` to **`~195px`**.
   - Remaining text area = `617 - 195 = 422px` = **`15` full ruled lines** (`15 × 28 = 420px`).
   - At `~22px` font size, `"Late Replies & Review SZN"` wraps into ~`13–14` lines (`14 × 28 = 392px < 422px`), so all 5 cards fit completely inside the Polaroid frame.
   - If a future `backNote` exceeds `15` lines (or on narrow `360px` phones), `overflow-y: auto` + `background-attachment: local` scrolls the ruled lines *with* the text inside the `2D` `<p>` without flattening `.flip-card`'s `preserve-3d` or moving the Flip button (`0px` layout shift).
3. **Safe post-twirl unfold effect (`transform: scaleY(0.88 → 1)` + `opacity: 0 → 1` at `440ms` delay):**
   - Animating only `transform` and `opacity` on the inner `.memory-note-sheet` (while the cream `.flip-back` border stays solid) gives the stationery a clean unfolding pop right as the `720ms` twirl lands — with **0px** button jump, **0** reflow, and **0** `preserve-3d` flattening.

---

## 4. Verification Checklist After Integrating

After applying Part 1 and Part 2, test these in the browser:

1. **Gate Debug Switches (`content.js`):**
   - With `gates: { pinCode: false, candles: false }`, page loads straight into `#main`.
   - With `gates: { pinCode: true, candles: true }`, page starts on `#lock`, accepts `0317`/`0901`, goes to `#candles`, then transitions to `#main`.
2. **Timeline Lightbox 3D Flip & Balanced Height:**
   - Open `"Late Replies & Review SZN"` and compare it to `"Where It All Started"` — both front Polaroids should have the same tight bottom padding with **no extra white space** beneath the caption.
   - Verify the `"Flip over to read the back"` button is centered (no longer shifted 43px right) and does not jump vertically when flipping.
   - Click it: card performs a smooth 3D `rotateY(180deg)` flip followed by the in-place stationery sheet reveal (`.memory-note-sheet`) with the matching corner sticker stamp (`coffee`, `phone`, `strawberry`, `stethoscope`, `sneaker`).
   - Verify multi-paragraph `backNote` entries (e.g. `"Late Replies & Review SZN"` and `"The Day You Let Me Court You"`) keep their blank line breaks (`\n\n`), and if a note overflows on a small mobile screen, the ruled lines scroll smoothly with the text.
3. **Multi-Photo Carousel + Tall Screenshots:**
   - Open `"Where It All Started"` (2 photos), `"Late Replies & Review SZN"` (4 photos, including tall `.PNG` screenshots), and `"The Day You Let Me Court You"` (4 photos).
   - Verify `‹` / `›` buttons and `ArrowLeft` / `ArrowRight` keys cycle photos and update `"• 1 / N"` in the date header.
   - Verify tall `.PNG` screenshots (`IMG_0553.PNG`, `IMG_0983.PNG`) display uncropped over a blurred backdrop.
   - Flip to the back while on photo 2+, verify `‹` / `›` buttons cannot be clicked or focused through the back face, then flip back or click another photo.
4. **Error Fallback & Close Cleanup:**
   - Close the modal (`×`, backdrop click, or `Escape`) and verify focus returns to the clicked Polaroid and `ArrowLeft` / `ArrowRight` no longer trigger anything.
   - Scrollbar remains visually hidden while scrolling works normally.

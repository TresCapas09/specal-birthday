# Can a fold/unfold play after the flip? Short answer: yes, if it stays inside the card

## Context
Section 3.2 of `DOWNLOADS_INTEGRATION_GUIDE.md` argues that a "flip, then fold/unfold" animation can't work. You asked for my own view, with evidence. I read the CSS now in `public/birthday-site/styles.css` (lines 308–393) and `openLightbox` in `public/birthday-site/app.js`. I did not measure anything in a browser, so pixel figures quoted from the guide are its estimates, not measurements.

## Verdict
- **What won't work well:** an unfold that makes the card **taller** after the flip. The guide is right about that.
- **What will work:** an unfold that plays **within the card's current size**, using only `transform` and `opacity`. Browsers handle that fine. The guide's proofs don't rule it out, and its own CSS already does a weaker version: the back sheet stretches from 88% to full height and fades in.

## Evidence, numbered

1. **Transforms don't change layout. True, and it argues for an in-place fold.** A `rotateX` or `scaleY` fold never moves the flip button or resizes the modal. A fold that only changes how the card looks is free of the layout jump in proof #3.

2. **Proof #2 (overflow flattens 3D) is real, but it only applies to the element that holds the 3D space.** Under the CSS Transforms Level 2 rules, properties such as `overflow`, `opacity` < 1 and `clip-path` flatten the element they're on. The only element that needs 3D for the flip is `.flip-card`, the one with `preserve-3d`. Anything inside a face is drawn flat onto that face anyway. The current CSS shows this:
   - `.lightbox .memory-note-copy` has `overflow-y: auto` (styles.css, about line 380);
   - `.memory-note-sheet` starts at `opacity: 0` (about line 356);
   - both sit inside `.flip-back`, and the guide says the 3D flip still works.

   So clipping or hiding inside the back face can't break the twirl. Proof #2 only rules out putting `overflow: hidden` on `.flip-card` itself.

3. **A folding flap inside the back face can still look 3D.** Give the flap's parent its own `perspective`. A `rotateX` on the flap then shows real depth, and the result is flattened onto the back face. That needs no nested `preserve-3d`, so `.flip-card` is untouched.

4. **Proof #3 (the ~89px jump and screen overflow) only applies to a fold that grows the card.** If the fold stays the size the back face already has (`position: absolute; inset: 0`, about line 342), the card height stays the same. The button doesn't move and the modal doesn't re-center.

5. **Proof #4 (text cut at the crease) assumes the note text is split across the two halves.** The usual fix is for the flap to be **blank paper**, the folded-up back of the sheet. It swings open over the note and disappears once it's past 90° (`backface-visibility: hidden`). Nothing gets cut, and the note's own scrolling isn't affected.

6. **Timing works.** The flip takes 720ms (`.flip-card` transition). If the fold starts after a 720ms delay instead of the current 440ms, it plays after the twirl has finished. When the card is flipped back, the fold resets with no delay while the back is turning away, so you don't see it.

7. **Real risks, which are not reasons it can't work:**
   - Safari has known glitches when `backface-visibility` is used inside a face that is already flipped. The flap might flicker there. Check it on an iPhone.
   - Reduced motion needs an extra rule so the flap is simply not shown.

## Recommended change (if you want it applied)
CSS only, in `public/birthday-site/styles.css`. No JS changes, and `openLightbox` stays as it is.

- `.memory-note-sheet`: add `position: relative; perspective: 900px;`, and drop the `scaleY(0.88)` stretch in favor of the flap below. Keep the opacity fade-in.
- New `.memory-note-sheet::after` (the blank flap):
  - `content: ""; position: absolute; left: 0; right: 0; top: 0; height: 50%;`
  - same paper background and border as the sheet;
  - `transform-origin: bottom center; backface-visibility: hidden;`
  - starts at `transform: rotateX(0)`, covering the top half;
  - when the card is flipped (`.flip-card.is-flipped .memory-note-sheet::after`), it goes to `rotateX(180deg)` over about 450ms with a 720ms delay;
  - when flipping back, it resets with `transition-delay: 0`.
- Bottom half before the unfold: add a second blank pseudo-element, `.memory-note-sheet::before`, over the bottom half. It fades out (opacity only, same delay) while the flap swings down, so the sheet reads as "folded in half, then opened".
- Reduced motion: add `.memory-note-sheet::before, .memory-note-sheet::after { display: none; }` to the existing `@media (prefers-reduced-motion: reduce)` block (about line 391).

## Verification
1. Open "Late Replies & Review SZN" and press Flip. The twirl finishes first, then the top flap swings open. The flip button doesn't move, and the front shows no white gap.
2. Press "Flip back to the photo". There should be no leftover flap or flicker on the photo side.
3. On a long note, scroll the text after the unfold. It should still scroll inside the card.
4. Check in Chrome, Firefox, and Safari or an iPhone, which is the riskiest.
5. Turn on reduced motion in your system settings. The note should appear without the flap.

# Lotso Hugging Bear Cutout — Character Animation Specification

This document details the exact artwork rig, idle micro-animations, click-to-hug state machine, and customization controls for the **September 1st Miniso Lotso Hugging Bear Cutout** at the finale of Zia Chloe's birthday website.

---

## 1. Files Involved

| File | Role |
| :--- | :--- |
| `public/birthday-site/assets/photos/lotso-bear.svg` | Standalone local vector copy of the original strawberry-pink Lotso cutout (no external/Figma server URLs). |
| `public/birthday-site/app.js` (`LOTSO_SVG` & `buildLotso()`) | Inline interactive SVG rig (so CSS/JS control limbs seamlessly even offline over `file://`) + hold-and-return timer controller. |
| `public/birthday-site/styles.css` (`Lotso die-cut sticker` section) | Nested idle keyframes + spring-eased CSS transitions for zero-snap pose blending. |
| `public/birthday-site/content.js` (`window.BIRTHDAY_CONFIG.lotso`) | Easy settings for `hugHoldMs` (default `2800` ms), `caption`, `hint`, and the 12 rotating birthday hug lines. |

---

## 2. Three-Phase Animation State Machine

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ 1. IDLE STATE (Default / Continuous)                                    │
│  • Original welcoming paw wave (3.0s loop — never tucks behind body)    │
│  • Soft plush breathing pulse (3.8s loop)                               │
│  • Natural open-eye blink (every 4.8s) + subtle ear perk (every 5.2s)   │
│  • Gentle beat sway whenever background music is playing                │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │
                         [Click / Tap]
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 2. HUG-WAIT POSE (Active for `hugHoldMs` = 2.8 seconds)                 │
│  • Joyful plush hop on click (`500ms` spring)                           │
│  • Both arms sweep HIGH above shoulders (`680ms` spring overshoot)      │
│  • Open eyes fade out → happy closed-eye arcs (`◡ ◡`) appear            │
│  • Neutral mouth swaps cleanly to warm open plush grin + rosy blush     │
│  • Gentle eager sway while waiting for Zia Chloe's hug                  │
│  • Floats 7 strawberry & rose-heart doodles + chime + speech bubble     │
│  • (Tapping again mid-hug gives a fresh hop + new line & resets timer!) │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │
                   [After 2.8s without clicks]
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 3. SMOOTH GLIDE BACK TO IDLE (~0.68 seconds)                            │
│  • Arms lower smoothly via CSS transition (`680ms` cubic-bezier)        │
│  • Closed eyes & wide grin crossfade softly back to warm open eyes      │
│  • Outer idle paw layer unpauses at its exact frame (zero pixel snap!)  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Why It Never Snaps or Jumps (Additive Nested SVG Rig)

Earlier CSS keyframe swaps caused visual jumps when switching between an `infinite` idle animation and a click animation on the same `<g>` element. To make the motion smooth at any click moment:

1. **Outer Limb Group (`.l-arm-idle-l` / `.l-arm-idle-r`):**
   - Runs the **original welcoming paw animation** (`arm-l` / `arm-r`, `3s ease-in-out infinite`).
   - Pauses cleanly in place (`animation-play-state: paused`) during `.lotso.hug` and resumes from that exact millisecond afterward.
2. **Inner Limb Group (`.l-arm-l` / `.l-arm-r`):**
   - Uses **CSS `transition`** (`680ms cubic-bezier(0.22, 1.16, 0.36, 1)`) rather than destructive keyframes.
   - Raising on click (`translate(±10px, -64px) rotate(±14deg)`) and lowering after `2.8s` (`translate(0, 0) rotate(0deg)`) smoothly interpolate from any position—even if tapped repeatedly.
3. **Clean Facial Layer Crossfade (`.l-eyes` + `.l-mouth-idle` ↔ `.l-happy`):**
   - Hides the neutral mouth stroke while showing the happy open plush smile so strokes never stack on top of each other.
4. **Expanded Cutout Safe Padding (`viewBox="-8 -14 236 260"`):**
   - Gives extra headroom above his ears and raised paws so the white 3px die-cut paper sticker border never clips at the top edge.

---

## 4. Quick Tuning Guide

- **Change how long he holds his arms up waiting for a hug:**
  Open `public/birthday-site/content.js` and edit:
  ```js
  hugHoldMs: 2800, // e.g. 3500 for 3.5 seconds, or 2000 for 2 seconds
  ```
- **Edit his birthday speech-bubble lines:**
  Update the `lotso.lines` array in `public/birthday-site/content.js`.
- **Adjust arm lift speed or height:**
  In `public/birthday-site/styles.css`, edit `.l-arm-l` / `.l-arm-r` (`transition` duration) and `.lotso.hug .l-arm-l` / `.lotso.hug .l-arm-r` (`translate` / `rotate` values).

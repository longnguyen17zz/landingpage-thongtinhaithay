# 04 — Design spec (condensed)

## Tokens (`src/index.css` `@theme`)
- Colors: `pps-red` #c8102e, `pps-red-dark` #9c0c24, `pps-orange` #f7941d, `pps-yellow` #ffc20e, `ink` #1a1a2e, `navy` #0f1b3d, `surface` #fff7ec, `surface-alt` #fff3e0, `cream` #fffaf2. **Approximate — swap for confirmed brand hex.**
- Radius: `card` 16px, `pill` 999px.
- Shadow: `card` — soft navy-tinted elevation for cards/buttons.
- Font: system sans fallback stack (no brand font supplied).

## Breakpoints tested
Tailwind defaults map to the required set: base (360/390 mobile) → `sm:` (≥640, covers 768 tablet reasonably) → `md:` (≥768) → layout switches from stacked to 2-column at `md:`. Verified via `npm run build`/`tsc`; manual resize QA still required (see `05-qa-checklist.md`) since no automated browser was available in this session.

## Section-by-section behavior
- **Header**: sticky, white, PPS-yellow CTA pill, hamburger menu under `md:`.
- **Hero**: red gradient, two circular teacher portraits flanking the headline on desktop; stacked (headline → both portraits → CTAs) on mobile via source order + flex `order-*`.
- **Teacher overview**: two cards, alternating photo/text alignment (not identical mirrored cards) to avoid "same card repeated" per brief.
- **Deep-dive sections**: editorial split (text+bullets / video), second section horizontally reversed via `md:[&>*:first-child]:order-2` and uses navy tone instead of red to create rhythm.
- **Video**: thumbnail button → focus-managed modal, Escape to close, backdrop click to close, real `<iframe>` when a URL exists, otherwise an honest "pending" message — never a fake player.
- **Learning path**: 3-step cards with connecting arrow on desktop, stacked on mobile.
- **Results**: single reusable carousel (prev/next buttons + arrow-key support), ready for more cards once approved data exists.
- **FAQ**: semantic accordion (`<button aria-expanded>` + `aria-controls`/`role="region"`), CSS grid-rows transition respecting `prefers-reduced-motion`.
- **Consultation**: navy section, form in a white card, idle/loading/success/error states, values preserved on error (React state is never cleared on failure).
- **Footer**: dark, confirms-pending contact note, nav links mirror header anchors.

## Accessibility
- All interactive elements are real `<button>`/`<a>`, with visible focus rings (`:focus-visible` token).
- Form has associated `<label for>`, `aria-invalid`, `aria-describedby` error text.
- Modal manages focus and Escape key; body scroll locked while open.
- `prefers-reduced-motion` disables scroll-behavior/animations globally in `index.css`.

## Performance
- Hero image not lazy-loaded (LCP); deep-dive video thumbnails use `loading="lazy"`.
- No video iframe is mounted until the user clicks play.
- Minimal dependencies (React + Tailwind only).

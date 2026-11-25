# 05 — QA checklist

## Automated / performed in this session
- [x] `npx tsc -b --noEmit` — passes, no type errors.
- [x] `npm run build` — passes, produces `dist/` without errors.
- [x] `npm run dev` — server boots and serves `index.html` correctly (checked via `curl`).

## NOT performed in this session (no browser/screenshot tool was available)
These require a human (or a future session with browser tooling) to actually open the page:
- [ ] Visual inspection at 1440 / 1280 / 768 / 390 / 360px.
- [ ] Browser console error check while clicking through the page.
- [ ] Manual click-through: nav anchors, hero CTAs, "Tìm hiểu thêm" links, video open/close + Escape, FAQ accordion open/close, results carousel prev/next + arrow keys, form validation (empty/invalid phone), form submit without `VITE_CONSULTATION_ENDPOINT` set (should show the "not connected" error, not a fake success).
- [ ] `prefers-reduced-motion` behavior check in a real browser.
- [ ] Lighthouse/axe accessibility pass.

**Per the brief's own rule ("Do not claim visual QA if the rendered page was not inspected"), the items above are explicitly left unchecked rather than claimed.** To run them: `npm run dev` and open `http://localhost:5173` (or the port Vite reports), then resize/DevTools-inspect at the breakpoints above.

## Functional logic verified by code review
- Form: required-field + VN phone-format validation client-side; on success shows a thank-you message; on missing endpoint or network failure shows a visible error and preserves entered values (React state untouched on failure path).
- FAQ: real `<button aria-expanded>` / `aria-controls` / `role="region"` accordion, one open at a time.
- Video modal: traps Escape key, restores body scroll on close, focuses the close button on open.
- Carousel: wraps around both directions, responds to ArrowLeft/ArrowRight when focused.

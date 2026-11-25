# 00 — Repo audit

## Starting state
- Repository https://github.com/longnguyen17zz/landingpage-thongtinhaithay was empty (no commits, no files) when cloned into this working directory.
- No existing framework, routing, styling system, component library, form/API/CRM integration, or analytics to preserve.
- Conclusion: this is a **greenfield build**, not a rebuild of an existing app. The "keep existing stack" rule therefore does not constrain a prior stack; a new, conventional stack was chosen for maintainability.

## Stack chosen
- Vite 8 + React 19 + TypeScript (strict, project-references build via `tsc -b`).
- Tailwind CSS v4 (via `@tailwindcss/vite`), design tokens defined with `@theme` in `src/index.css`.
- No router (single-page landing page; in-page anchor navigation only).
- No UI component library added (kept dependency footprint minimal per brief).

## Entry points
- `index.html` → `src/main.tsx` → `src/App.tsx`.
- `src/App.tsx` composes the 9 page sections in the required order.
- `src/content/siteContent.ts` — all copy/content, separated from layout components.
- `src/content/images.ts` — image asset registry.
- `src/lib/analytics.ts` — console-logging analytics shim (no provider wired).

## Form / API / CRM
- No backend, API route, or CRM integration exists in the (empty) repository.
- `ConsultationForm` reads `import.meta.env.VITE_CONSULTATION_ENDPOINT`. If unset, submitting shows a clear error state ("chưa được kết nối CRM/endpoint") instead of faking success. **NEED OWNER CONFIRMATION**: real endpoint/CRM to POST to.

## Analytics / SEO
- No analytics provider existed. `track()` in `src/lib/analytics.ts` logs events to console in dev only; swap its implementation for a real provider later without touching call sites.
- Basic SEO added in `index.html`: title, meta description, OG tags (og:image is a placeholder — **NEED OWNER CONFIRMATION**).

## Baseline check
- `npx tsc -b --noEmit` — passes.
- `npm run build` — passes (`dist/` output generated).
- `npm run dev` — boots and serves without errors.

## Risks / notes
- No automated browser screenshot tool was available in this session, so visual QA at each breakpoint must still be done by a human opening the dev server (see `05-qa-checklist.md`).
- All teacher photos are low-resolution crops from the Product Owner's concept screenshots, used only as **preview placeholders** (see `03-missing-assets.md`). They must be replaced with real high-resolution portraits before any public launch.
- No video files/URLs exist yet; video sections render a clearly-labeled "video pending" state instead of a fake player.

## Recommended implementation
Implemented as planned: component-based sections (not a single background image), Tailwind design tokens, real interactive video modal, real accordion FAQ, real carousel, real client-validated form with idle/loading/success/error states.

# PPS Vietnam IELTS — Landing Page

Landing page introducing Thầy Nguyễn Hữu Phúc and Thầy Grant J. Riley, built with Vite + React + TypeScript + Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev     # local dev server
npm run build   # production build (tsc -b && vite build)
```

## Project docs

See [`docs/landing-rebuild/`](docs/landing-rebuild/) for the audit, content fact sheet, missing-assets checklist, design spec, and QA checklist produced during this build.

## Known gaps before launch

- Teacher portraits are low-resolution placeholders cropped from the concept screenshots — need high-resolution originals.
- No video URLs/files yet — video sections show a "pending" state.
- No lead-capture endpoint/CRM configured — set `VITE_CONSULTATION_ENDPOINT` to enable real form submission.
- Official contact info, privacy policy wording, and confirmed brand colors/claims are pending Product Owner sign-off.

Full list: [`docs/landing-rebuild/03-missing-assets.md`](docs/landing-rebuild/03-missing-assets.md).

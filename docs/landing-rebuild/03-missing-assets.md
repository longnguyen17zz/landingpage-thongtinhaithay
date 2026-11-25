# 03 — Missing / pending assets

- [ ] PPS Vietnam IELTS logo (SVG preferred) — currently a text+circle "P" mark in `SiteHeader`, not a real logo.
- [ ] High-resolution portrait of Thầy Phúc — currently `src/assets/images/phuc_placeholder.png`, a **low-resolution crop taken from the Product Owner's concept screenshot** (used only because the brief forbids AI-generated portraits; this is a real photo of the real teacher, but compressed and small — not an acceptable final asset).
- [ ] High-resolution portrait of Thầy Riley — same situation, `riley_placeholder.png`.
- [ ] Optional joint photo of both teachers — not supplied, not used.
- [ ] Video URL/file for Thầy Phúc's method video — not supplied. `teacherDeepDive.phuc.video.url` is `null`; UI shows a clear "video pending" state.
- [ ] Video URL/file for Thầy Riley's IELTS Speaking video — not supplied, same handling.
- [ ] Video thumbnails/posters — reusing the same low-res portrait crops as temporary posters.
- [ ] Approved student result data (band scores, verified) — not supplied; placeholder card labeled as pending in-UI.
- [ ] Testimonial text + permission — not supplied.
- [ ] Student image permissions — not applicable yet (no student images used).
- [ ] Official learning path / course details — brief only gives illustrative 3-step outline; real curriculum not supplied.
- [ ] Official contact information (hotline/email/address) — not supplied; footer shows a confirmation-needed note instead of fabricated contact details.
- [ ] Privacy policy / consent wording — not supplied; form shows a generic, non-legal privacy note and no policy link yet.
- [ ] Brand favicon — currently the default Vite favicon (`public/favicon.svg`).
- [ ] Brand color values (exact PPS red/orange/yellow hex) — current tokens in `src/index.css` are visual approximations from the screenshots, not confirmed brand hex codes.
- [ ] `VITE_CONSULTATION_ENDPOINT` — no lead-capture endpoint/CRM exists; form reports "cannot send" until one is configured.

Once assets are supplied: replace files in `src/assets/images/`, set the `url`/`posterKey` fields in `src/content/siteContent.ts`, fill `footer.contact` and `studentResults`, and set the `VITE_CONSULTATION_ENDPOINT` env var.

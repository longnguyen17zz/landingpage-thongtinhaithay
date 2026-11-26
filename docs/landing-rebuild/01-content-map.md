# 01 — Content map

Page order (fixed, per brief):

| # | Section | Component | Anchor |
|---|---------|-----------|--------|
| 1 | Hero banner — both teachers | `HeroSection` | `#top` |
| 1.1 | Value prop (2 icon cards) — added to match Product Owner's visual reference | `ValuePropSection` | — |
| 1.2 | Slim CTA bar — added to match Product Owner's visual reference | `QuickCtaBar` | — |
| 2 | Profile overview (split) | `TeacherOverviewSection` | `#teachers` |
| 3 | Thầy Phúc deep-dive + video | `TeacherDeepDiveSection` | `#teacher-phuc` |
| 4 | Thầy Riley deep-dive + video | `TeacherDeepDiveSection` | `#teacher-riley` |
| 5 | Lộ trình học | `LearningPathSection` | `#learning-path` |
| 6 | Kết quả học viên | `StudentResultsSection` | `#results` |
| 7 | FAQ | `FAQSection` | `#faq` |
| 8 | CTA đăng ký tư vấn | `ConsultationCTASection` | `#consultation` |
| 9 | Footer | `SiteFooter` | — |

Navigation (`SiteHeader`) links to `#teachers`, `#learning-path`, `#faq`, `#consultation`, matching the brief's nav items (Hai thầy / Cách học / Hỏi đáp / Đăng ký tư vấn).

Note: the "Bộ 24 phương pháp" section is intentionally **not** included — Product Owner already decided to drop it (brief §Section 3).

Note: `ValuePropSection` and `QuickCtaBar` were added after visually comparing the build to the Product Owner's hero reference screenshot — they reproduce the icon-feature row and slim navy CTA bar that sit directly under the hero in that reference. They insert additively between sections 1 and 2; no required section was removed or reordered. Their copy ("Nhận diện đúng vấn đề", "Định hướng cách cải thiện", "Đừng tự loay hoay một mình. Hãy bắt đầu từ đúng chỗ.") is taken verbatim from the approved reference image.

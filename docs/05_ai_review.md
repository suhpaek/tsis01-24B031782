# 05 — Agentic code review

An independent Codex subsession reviewed the repository and assignment constraints. Findings were checked against source and local HTTP/build evidence. This review did not deploy the site or perform a human/browser review.

| ID | Suggestion | Decision | Reason | Evidence |
|---|---|---|---|---|
| R-01 | Keep Telegram secrets server-side and return unavailable when missing. | Accepted | Contact handler reads only environment variables and returns 503 if either value is absent. | `src/app/api/contact/route.ts`; HTTP check T-15 |
| R-02 | Keep transcript data private and show course names only. | Accepted | Public dictionary contains selected course titles and omits marks; rendered scan found no GPA/grade tokens. | `src/content/portfolio.ts`; T-03/T-04 |
| R-03 | Keep mobile navigation and responsive breakpoints. | Accepted | Header has a marked mobile menu and stylesheet defines responsive breakpoints/reduced motion. A real 375px browser check is still pending. | `src/app/[locale]/page.tsx`; `src/app/globals.css`; browser check pending |
| R-04 | Replace the no-op `DocumentLanguage` component with client-side mutation. | Corrected | The component was unnecessary, so it was removed. Root layout sets `<html lang>` server-side from locale middleware/header; HTTP checks passed for all locales. | `src/app/layout.tsx`; `src/proxy.ts`; T-06–T-08 |
| R-05 | Convert the site to a static export for InfinityFree. | Rejected | Student explicitly selected Render and Next.js API routes; static export would remove server-side Telegram handling and conflict with the chosen hosting decision. | Student message; `render.yaml`; contact route |

## Additional review findings

- Solar icon imports are `ArrowRightUpIcon` and `HamburgerMenuIcon` from the linear style. The Solar Icons documentation states the icon set's license; `LICENSES.md` records package and attribution. Verify package notice before final release.
- Contact rate limiting uses process memory, so limits reset on restart and are not shared between instances. This limitation is documented in `docs/04_testing.md`.
- Public work/project claims originate in the student-provided draft resume; the student should recheck quantified claims and all professional links before launch.
- Portrait, public deployment, human review, screenshot, and teacher checkpoints are pending. No successful Telegram message has been verified.
- A reviewer suggested checking Russian/Kazakh source encoding. This was not confirmed as a defect; UTF-8 HTTP content returned correctly on local routes, but a fluent human translation review remains pending.

# 04 — Testing, security, and quality

## Traceability and executed checks

`docs/tests.csv` maps all six acceptance criteria to observed HTTP checks. 26 assertions passed locally against the production Next.js server, including locale routes and `<html lang>`, required section and language markers, translated Cyrillic text, privacy exclusions, portrait collage markup and alt labels, contact validation, the no-secret response, and the honeypot. ESLint and the production build passed. Result JSON: `docs/evidence/http-checks-2026-12-06.json`; process output: `docs/evidence/build-and-lint.txt`.

The first root redirect probe followed the redirect and saw the final `200`. A corrected no-follow probe confirmed `307 Location: /en`; the corrected outcome is recorded in T-01.

## Manual and deployed checks still required

No second person has performed a user review yet. The connected browser service was unavailable in this session, so no real browser viewport, keyboard-only review, screen reader, browser compatibility pass, or public Render deployment check was performed. These remain release blockers for the assignment checklist. Do not describe HTTP source checks as visual browser verification. Student will deploy on Render and should then test every locale, links, form, responsive layout, and HTTPS URL.

## Security review

- No authentication or protected content is needed.
- Contact inputs are validated and length-limited server-side. A honeypot and in-memory rate limit are present.
- Non-object JSON payloads are rejected; expired in-memory rate records are periodically removed.
- Telegram token and chat ID are read only on the server from environment variables. Missing configuration returns HTTP 503 without revealing secret values.
- Live Telegram delivery is not verified because credentials are intentionally absent.
- No phone, grades, GPA, birth date, high school, or transcript document appears in rendered HTML.
- Before public launch, independently inspect Git history and Render environment settings for secrets, verify external links, review CV claims, and confirm asset licenses.

## Defects and corrections

| Defect | Evidence | Correction |
|---|---|---|
| Next's generated starter page was present in the initial scaffold. | Starter content appeared in generated `src/app/page.tsx`. | Replaced it with redirect to `/en` and a custom portfolio page. |
| Initial build failed at Windows worker creation (`spawn EPERM`) in the sandbox. | First `bun run build` compiled, then exited at TypeScript worker startup. | Reran with approved unsandboxed execution; build completed successfully. |
| Next cache-component prerendering rejected request headers used for locale metadata. | Build error on `/_not-found` about dynamic headers during prerender. | Disabled cache components and marked the root layout dynamic; production build then passed with locale-specific server-rendered `<html lang>`. |

## Limitations

The in-memory rate limit resets on process restart and is not shared across Render instances. It is a basic abuse control, not a robust production rate limiter. Add a shared store or platform protection if the public form receives abuse. The contact message delivery and graceful failure were checked only with secrets absent; do not claim Telegram delivery works until configured and tested.

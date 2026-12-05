---
id: 4
date: 2026-12-06
tool: OpenAI Codex subsession
model: GPT-6 (label visible in session)
stage: testing and debugging
---
## Prompt summary
Convert local production-server observations into traceable tests and separate verified from pending work.

## Exact prompt
Here are real results from my local production server: the Next.js build passed; HTTP checks passed on /en, /ru, /kk, all eight data-section markers, all language test IDs, localized <html lang>, title, omission of GPA/grades/phone/high school, accessible portrait placeholder, no unlabelled <img>, malformed and invalid contact rejection (400), missing Telegram configuration (503), and honeypot no-op (200). An initial root redirect check followed the redirect automatically and reported 200; a no-follow check then confirmed 307 Location: /en. Help me turn this evidence into a traceable test table and identify the boundary between verified and still-unverified behavior. Do not claim visual/browser, deployed, cross-browser or other-person testing. Suggest regression cases for contact validation, translations, responsive layout, external links and secrets.

## Complete response
The subsession recommended a traceability table with test IDs for production build, three local locale routes, all eight section markers, language test IDs, rendered `html lang`, title, privacy exclusions, portrait label, image alt scan, contact validation, missing Telegram configuration, honeypot, and corrected root redirect. It marked each of those observed outcomes PASS and advised attaching actual terminal output and evidence paths. It explicitly bounded verified results to local build/HTTP/markup/privacy/contact responses. It listed visual/browser interaction, responsive layout, cross-browser behavior, deployed Render behavior, external-link destinations, successful Telegram delivery with configured secrets, and other-person manual review as unverified. It suggested regression checks for malformed/overlong contact fields, repeated submissions and rate limiting, secret absence in client output/logs, every locale's text/metadata/messages, 375px and desktop widths, keyboard/focus, external HTTPS links, and post-deployment paths.

## Output used
The test matrix and verified/unverified boundary were used in `docs/tests.csv` and `docs/04_testing.md`.

## Problems found
The first redirect check followed 307 and reported the destination's 200. A no-follow request established the actual redirect. Browser, external, and hosted tests remain unrun.

## Changes made
Corrected T-01 to record 307 `/en`; separated local HTTP checks from pending browser, human, and deployment verification.

## Verification sources
`docs/evidence/http-checks-2026-12-06.json`, `docs/tests.csv`, `docs/04_testing.md`, local production server responses.

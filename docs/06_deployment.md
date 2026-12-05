# 06 — Deployment and launch evidence

## Target setup

The student selected Render. `render.yaml` defines a free Node web service using Bun, the production build/start commands, an `/en` health path, and private `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` variables. The current repository remote is `https://github.com/suhpaek/tsis01-24B031782`. `submission.json` now contains `https://aruzhan-zhenissova.onrender.com`; that URL could not be opened by the available web checker in this session, so its live status is unverified.

## Submission artifact status

The required presentation `submission/05_presentation.pptx` is not generated. The presentation skill's mandated `@oai/artifact-tool` runtime package is missing from this environment; its workspace setup check failed because the expected bundled package has no `package.json`, and no connected PowerPoint session is available. No substitute deck is represented as complete.

## Launch status

Deployment is intentionally left for the student, as requested. No Render service has been created or inspected in this session. Therefore there is no confirmed public URL, HTTPS check, live form delivery, launch screenshot, or final release SHA yet. The value in `submission.json` is a candidate URL supplied for the submission record; confirm it against the deployed Render service before treating it as public.

## Student launch checklist

1. Create a Render Web Service from the public repository and let Render read `render.yaml`.
2. Add Telegram token and chat ID as private Render environment variables; never place them in repository files, browser code, screenshots, or submission materials.
3. Wait for successful build and health check. Record the actual HTTPS `onrender.com` URL.
4. Open `/`, `/en`, `/ru`, `/kk` and check language, content, all links, form configured/unconfigured states, and mobile/desktop widths.
5. Ask at least one other person to use the site and record their feedback and resulting fixes.
6. Capture screenshots of desktop/mobile and each locale; store them under `docs/evidence/`.
7. Update `submission.json`, `submission/04_Demo.txt`, known limitations, and this file with the real URL/date/SHA.
8. Commit the final release and create the requested `v1.0` tag only after checks are complete.

## Launch record

| Field | Actual value |
|---|---|
| Public HTTPS URL | `https://aruzhan-zhenissova.onrender.com` (candidate recorded in `submission.json`; deployment and live status unverified) |
| Launch date | Pending |
| Final tag / 40-character SHA | Pending |
| Desktop/mobile screenshots | Pending |
| Locale/live contact checks | Pending |
| Known hosting limitation | Render free instance may sleep; verify current plan behavior at deployment |

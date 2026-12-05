# TSIS 01 — Aruzhan Zhenissova

Personal portfolio for the AI-Driven Software Engineering TSIS #01 assignment.

## Scope

An original, responsive portfolio for a KBTU Information Systems student. The site supports Kazakh, Russian, and English; summarizes approved education, selected completed courses, work experience, projects, interests, activities, plans, and safe contact options. It does not publish the academic transcript, grades/GPA, birth date, high-school name, personal phone number, or private documents.

## Stack and commands

- Next.js App Router, TypeScript, Tailwind CSS
- Bun 1.3.14 (local environment)
- Render Web Service configuration in `render.yaml`

```sh
bun install
bun run dev
bun run lint
bun run build
```

Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` as private Render environment variables to enable server-side contact delivery. The site must remain usable if either value is missing. Never commit secrets. Render deployment and public-site verification are owner tasks and are not claimed until actually completed.

## Structure

- `src/` — deployable Next.js website source
- `docs/` — requirements, privacy, design, test records, launch evidence, diagrams
- `ai/` — exact AI prompts/responses and student evaluation
- `submission/` — required final submission artifacts

## Acceptance summary

- Every essential section and UI string is available in kk/ru/en.
- Language controls use `data-testid="lang-kk|lang-ru|lang-en"` and update `html lang`.
- Required content sections use the guide's `data-section` markers.
- The page has meaningful metadata, UTF-8/viewport metadata, accessible navigation and image alternatives.
- No horizontal scrolling at 375px; no transcript grades, GPA, date of birth, phone, or high school are published.
- Tests and external deployment are recorded only after execution, with evidence.

See `AGENTS.md` for repository instructions and `docs/` for the traceable assignment sources.

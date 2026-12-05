# Repository instructions

## Scope
Build and document the TSIS #01 personal portfolio described in `README.md` and `docs/01_requirements.md`. Keep personal claims grounded in the student-provided resume/context. The transcript PDF is private source material: course titles may be selected, but grades, GPA, birth date, and the document itself must never enter the public site or repository.

## Commands
- Install: `bun install`
- Development: `bun run dev`
- Lint: `bun run lint`
- Production build: `bun run build`

## Conventions
- Next.js App Router, TypeScript, Tailwind CSS; use semantic HTML and accessible controls.
- Keep all essential user-facing content in `kk`, `ru`, and `en` dictionaries.
- Every language selector exposes the exact required test IDs and updates `<html lang>`.
- Mark all required content sections with `data-section` values from the submission guide.
- Do not add third-party assets without recording source, owner, and license in `LICENSES.md`.
- Keep server secrets in environment variables; never expose Telegram credentials to client code.
- Do not claim tests, human review, teacher checkpoints, or deployment unless performed and evidenced.

## Acceptance criteria
Follow `docs/requirements.csv`, `docs/tests.csv`, and the design/quality documents. Preserve repository structure and case-sensitive filenames in the submission guide.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

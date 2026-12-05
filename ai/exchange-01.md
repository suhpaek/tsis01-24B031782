---
id: 1
date: 2026-12-06
tool: OpenAI Codex subsession
model: GPT-6 (label visible in session)
stage: planning
---
## Prompt summary
Requirements baseline, privacy boundaries, user stories, and iterative backlog from the assignment brief.

## Exact prompt
Act as a requirements analyst for my original personal website for TSIS #01. Use the assignment brief and submission guide in this conversation. Student: Zhenissova Aruzhan, ID 24B031782. Use only confirmed facts from the provided resume and academic record. Do not include grades, GPA, birth date, phone, home address, or documents. The site must present KBTU/Information Systems, safe public projects/skills, and support Kazakh, Russian, and English. Draft audience, user goals, scope, constraints, risks/exclusions, at least 8 functional requirements, at least 6 nonfunctional requirements, and 6 Given/When/Then user stories with stable IDs and a prioritized backlog over at least two iterations. Match guide limitations including InfinityFree hosting and avoid making up personal facts, checkpoints, or tests. Mark unresolved details that need the student’s answer. Return concise Markdown and point out conflicts such as a Next.js/Telegram API contact form versus InfinityFree.

## Complete response
### Audience and goals
Recruiters, fellow students, collaborators, and visitors interested in the student's Information Systems studies and projects. Visitors should understand academic focus, explore subjects/projects, switch between Kazakh, Russian, and English, and find a privacy-conscious contact route.

### Scope
A responsive portfolio with introduction, education, selected subjects, activities/interests, projects and skills, future plans, contact, and privacy statement. Resume supports KBTU, BSc Information Systems, expected 2028, listed projects/skills. Course titles may come from the academic record, which is private source material. Grades/GPA, birth date, phone, and academic documents are excluded.

### Constraints, risks, exclusions
- Guide requires public GitHub and HTTPS InfinityFree subdomain; do not buy hosting/domain.
- InfinityFree does not run Next.js server/API routes, so Telegram contact conflicts with that host.
- Never commit/expose Telegram credentials.
- Do not publish private identifiers, grades, documents, or another person's photo without permission.
- Verify resume claims and links. High school, interests, activities, achievements, and plans need confirmation.
- Avoid authentication without a protected-content need and threat model.

### Functional requirements
FR-01 approved introduction; FR-02 KBTU and Information Systems education without private records; FR-03 selected completed courses without grades; FR-04 approved projects/skills and safe links; FR-05 complete three-language essential content; FR-06 language switching on every main page updates document language; FR-07 approved activities/interests and future plans; FR-08 privacy statement and non-exposing contact route. Priorities: FR-01–06 and FR-08 high; FR-07 medium. Iteration 1: FR-01–04; iteration 2: FR-05–08.

### Nonfunctional requirements
NFR-01 responsive mobile/desktop and no horizontal scroll at 375px; NFR-02 semantic structure, keyboard access, visible focus, meaningful image alt, readable contrast; NFR-03 UTF-8, correct page language, meaningful title, reviewed translations; NFR-04 exclude private data/secrets; NFR-05 efficient mobile loading and lean dependencies; NFR-06 maintainable content/presentation separation, documented setup, editable diagrams. Priorities high except performance and maintainability (medium).

### User stories and criteria
US-01 understand portfolio. AC-01: Given home is open, when it loads, then approved intro appears without unsupported claims.
US-02 review education. AC-02: Given education is open, when reviewed, then it identifies KBTU and Information Systems without grades, GPA, or transcript.
US-03 explore subjects. AC-03: Given a subject is listed, when reviewed, then title is accurate and no mark appears.
US-04 assess projects/skills. AC-04: Given a project is displayed, when its link is followed, then it reaches the intended safe resource.
US-05 read in preferred language. AC-05: Given any main page, when KK/RU/EN is selected, then essential content is translated, switch remains available, and document lang matches.
US-06 contact safely. AC-06: Given activities/plans/contact are shown, when reviewed, then only approved facts appear and contact/privacy text exposes no unnecessary data.

### Backlog
Iteration 1: confirm public facts/exclusions; implement intro, education, subjects, projects/skills; create sitemap, wireframes, diagrams; build responsive first version and repository instructions. Iteration 2: review three languages/switching; add approved activities/plans/contact/privacy; check accessibility, responsiveness, links, security; record real results and prepare deployment evidence after host selection.

### Unresolved details
Exact course group; approved school/activities/interests/achievements/plans; resume claims/project links; host choice; contact method/secrets; portrait approval.

## Output used
IDs, scope, requirements and two-iteration backlog were adapted into `docs/01_requirements.md` and `docs/requirements.csv`. InfinityFree assumption was updated after the student chose Render.
## Problems found
Initial host conflicted with Next.js API; several personal fields unknown.
## Changes made
Student selected group `Thu, 14 - 17`, Render, and confirmed public interests/activity/future goal. High school omitted; Telegram secrets remain server-only.
## Verification sources
Assignment PDFs, student messages, `docs/01_requirements.md`, `docs/requirements.csv`.

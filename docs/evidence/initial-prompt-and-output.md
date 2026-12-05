# Initial AI prompt and first usable output

## Exact initial prompt

“Act as a requirements analyst for my original personal website for TSIS #01. Use the assignment brief and submission guide in this conversation. Student: Zhenissova Aruzhan, ID 24B031782. Use only confirmed facts from the provided resume and academic record. Do not include grades, GPA, birth date, phone, home address, or documents. The site must present KBTU/Information Systems, safe public projects/skills, and support Kazakh, Russian, and English. Draft audience, user goals, scope, constraints, risks/exclusions, at least 8 functional requirements, at least 6 nonfunctional requirements, and 6 Given/When/Then user stories with stable IDs and a prioritized backlog over at least two iterations. Match guide limitations including InfinityFree hosting and avoid making up personal facts, checkpoints, or tests. Mark unresolved details that need the student’s answer. Return concise Markdown and point out conflicts such as a Next.js/Telegram API contact form versus InfinityFree.”

## First usable AI output

The response identified recruiters, students, collaborators, and interested visitors as the audience; defined a trilingual responsive portfolio scope; excluded grades, GPA, birth date, phone, and academic documents; identified the InfinityFree versus Next.js/Telegram conflict; drafted eight functional and six nonfunctional requirements, six Given/When/Then stories, and a two-iteration backlog. Full exact exchange: `ai/exchange-01.md`.

## First usable implementation output

After the student clarified Render and approved public content, Codex created the initial working Next.js App Router site in `src/`, localized routes, server contact route, Tailwind styles, and Render manifest. Subsequent fixes and verification are recorded in exchanges 03–06 and `docs/04_testing.md`.

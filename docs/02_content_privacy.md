# 02 — Content, privacy, and ethics

## Content inventory

| Content | Source / owner | Public classification | Status |
|---|---|---|---|
| Name: Zhenissova Aruzhan | Student-provided | Public by approval | Approved |
| KBTU, BSc Information Systems | Student-provided | Public | Approved |
| Course titles (no marks) | Student-provided academic record | Public after selection | Approved as titles; transcript stays private |
| Metrix Flutter role and project descriptions | Student-provided resume context | Public by approval | Include; student should verify every quantified claim before launch |
| Slice and KBTU Campus projects | Student-provided resume context | Public links/content | Include approved resume details; verify links/claims before launch |
| Interests and Mentors/community activity | Student-provided | Public | Approved |
| Future goal: Senior Flutter developer | Student-provided | Public | Approved |
| High school | Student instruction | Omitted | Do not publish |
| Phone, grades, GPA, birth date, transcript PDF | Private source material | Private / omitted | Never publish or commit |
| Three portrait photos | Student-provided photographs | Public by approval | Included in `public/portraits/` |
| Icons | Solar Icons site | Third-party | Record individual icon and license before release |

## Classification

**Public:** approved name, education, selected course names, resume experience/projects/skills, approved interests and activities, career goal, and professional links. **Private:** personal phone, grades, GPA, birth date, original transcript, private accounts/credentials. **Omitted:** high school and unapproved or unsupported claims.

## Risk assessment

- **Oversharing:** transcript includes sensitive details. Mitigation: use course names only; do not store or publish the PDF.
- **Copyright:** third-party icon terms may vary. Mitigation: document source, owner, and license; portrait photos were supplied by the student for this portfolio.
- **False claims:** draft CV contains metrics and work/project claims. Mitigation: retain student attribution and ask student to check before public launch.
- **Generated text bias/errors:** translations and AI copy may change meaning. Mitigation: review each language and prefer concise factual wording.
- **Contact security:** Telegram bot secrets must never reach browser code or Git. Mitigation: server route and private Render env vars; validate input, rate-limit if practical, and fail closed when not configured.
- **Account security:** no authentication is required. Protect GitHub/Render accounts independently and never include credentials in submission.

## Contact and privacy notice

The public portfolio uses professional links and an optional server-mediated contact form; it does not show a phone number. The form should collect only a name, reply address, and message needed to respond. Add a short notice explaining that submitted messages are forwarded to the site owner. Live delivery remains unverified until Render is configured and tested.

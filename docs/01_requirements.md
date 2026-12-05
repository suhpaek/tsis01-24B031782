# 01 — Requirements baseline and Agile plan

## Audience and goals

The audience includes recruiters, fellow students, potential collaborators, and visitors interested in Aruzhan's Information Systems studies and software work. Visitors should be able to understand her focus, explore projects and selected courses, read the portfolio in Kazakh, Russian, or English, and find a privacy-conscious contact route.

## Scope

Build an original, responsive, trilingual personal portfolio using Next.js, Tailwind CSS, and Bun. Deploy configuration targets Render; the student will perform deployment. Content includes KBTU / BSc in Information Systems, selected completed course titles, CV work experience and projects, approved interests and activities, future goal, professional links, and privacy notice. High school is omitted. No authentication is planned.

## Constraints and exclusions

- Group must match the guide's form exactly: `Thu, 14 - 17`.
- Public content is limited to details the student approved. Do not publish transcript, grades/GPA, birth date, phone, high-school name, or private documents.
- Three portrait photos were supplied by the student and added to the public asset folder; the responsive masked gallery uses all three.
- Telegram credentials must be configured privately on Render. Contact must fail safely if missing.
- The Render target is configured, but the public URL and live checks remain unverified until the student deploys and checks the service.

## Functional requirements

| ID | Requirement | Priority | Iteration |
|---|---|---|---:|
| FR-01 | Show an approved introduction to Aruzhan and her Information Systems focus. | High | 1 |
| FR-02 | Present KBTU and BSc in Information Systems without transcript data. | High | 1 |
| FR-03 | Present selected completed courses accurately and without grades. | High | 1 |
| FR-04 | Present approved work experience, projects, and skills with safe links. | High | 1 |
| FR-05 | Present approved interests, activities, and future goal. | High | 1 |
| FR-06 | Provide complete Kazakh, Russian, and English essential content and interface. | High | 2 |
| FR-07 | Allow switching language from the main page and update `html lang`. | High | 2 |
| FR-08 | Provide a privacy statement and a safe contact method; Telegram delivery is enabled only when server secrets are configured. | High | 2 |
| FR-09 | Provide accessible responsive navigation and section links. | High | 2 |

## Nonfunctional requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-01 | Render correctly on mobile and desktop, with no horizontal scroll at 375px. | High |
| NFR-02 | Use semantic landmarks, keyboard access, visible focus, meaningful alt text, and readable contrast. | High |
| NFR-03 | Use UTF-8, correct language metadata, meaningful title, and reviewed translations. | High |
| NFR-04 | Keep private personal data and all secrets out of public/client files and Git history. | High |
| NFR-05 | Keep assets and dependencies lean for mobile performance. | Medium |
| NFR-06 | Keep translations/content separate from presentation and document setup and deployment. | Medium |

## User stories and acceptance criteria

- **US-01 (FR-01):** As a visitor, I want a concise introduction so I can understand whose portfolio I am viewing. **AC-01:** Given the home page, when it loads, then it shows approved facts only and has a meaningful title.
- **US-02 (FR-02):** As a visitor, I want to understand Aruzhan's education. **AC-02:** Given the education section, when I read it, then it names KBTU and Information Systems and contains no grades or private transcript.
- **US-03 (FR-03):** As a visitor, I want to browse completed subjects. **AC-03:** Given a course is listed, when I read it, then its title is accurate and no grade appears.
- **US-04 (FR-04):** As a visitor, I want to evaluate projects and work. **AC-04:** Given a project or role is shown, when I follow a link, then it goes to the intended safe public resource.
- **US-05 (FR-06, FR-07):** As a visitor, I want to read in my preferred language. **AC-05:** Given any page, when I select KK/RU/EN, then all essential content is translated, the controls remain available, and `html lang` becomes `kk`/`ru`/`en`.
- **US-06 (FR-08):** As a visitor, I want a safe contact method. **AC-06:** Given contact is available, when I submit valid details, then the server relays them only with configured secrets; otherwise it shows a clear unavailable response without exposing credentials.

## Prioritized iterations

**Iteration 1 — baseline and first usable site:** confirm public content and privacy boundaries; create requirements/design sources; build responsive single-page site with education, courses, experience, projects, interests, and plans; add initial English/Kazakh/Russian dictionaries.

**Iteration 2 — release quality:** review translations; finish language switching, contact and privacy; check accessibility, mobile, links, validation, errors, and security; record real results; prepare Render release and student-run launch evidence.

## Risks

Risk of publishing transcript data is mitigated by excluding the PDF and all grades/GPA/birth date from public artifacts. Generated text may overstate resume claims; student-provided claims should be reviewed before launch. Missing Render secrets disable Telegram delivery. Deployment and manual testing depend on student actions and must not be reported as complete prematurely.

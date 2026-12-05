---
id: 2
date: 2026-12-06
tool: OpenAI Codex subsession
model: GPT-6 (label visible in session)
stage: design
---
## Prompt summary
Design an original trilingual portfolio with sitemap, wireframes, diagrams, language behavior, and trade-offs.

## Exact prompt
Using the TSIS #01 brief and submission guide in this conversation, propose an original, accessible, multilingual personal website design for Zhenissova Aruzhan. The site must support kk/ru/en; include intro, education, subjects, activities, projects, plans, contact, and privacy sections; preserve required data-testid language controls and data-section markers. Provide sitemap, mobile and desktop low-fi wireframe descriptions, one Mermaid sequence/use-case and one component diagram, architecture and language switching behavior, plus two design tradeoffs. Do not invent high school, interests, achievements, extracurriculars, or career plans. The brief requires InfinityFree static hosting; acknowledge that a Next.js API route and Telegram bot require a different server host. Avoid copying the supplied reference site; make this a distinct student portfolio concept.

## Complete response
### Concept and sitemap
Proposed a “study field notes” concept: calm structured learning/work record with small progress markers, warm off-white, dark text and a restrained accent, distinct from the reference. One anchor page: `#intro`, `#education`, `#subjects`, `#activities`, `#projects`, `#plans`, `#contact`, `#privacy`; each uses corresponding `data-section`.

### Desktop wireframe
Header with name, navigation and KK/RU/EN. Intro with approved copy and portrait/art. Two-column education/subjects, activities/projects, plans, and contact/privacy.

### Mobile wireframe
Name and menu, visible KK/RU/EN, then single-column intro/art, education, subjects, activities, projects, plans, contact, privacy. Avoid horizontal scroll at 375px.

### Language behavior
Use `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`; use `data-testid="menu"` on mobile toggle. Keep dictionaries keyed by locale. Selection updates all text/metadata and `html lang` to kk/ru/en, preserves section/scroll where possible, optionally saves preference, and must not ship untranslated placeholders.

### Architecture
Semantic sections and reusable header, language switcher, section heading, project cards, footer. Separate translation data from presentation. Use meaningful title, UTF-8/viewport metadata, image alt, visible focus and contrast. InfinityFree conflicts with server-side Next.js/Telegram: choose another host for this contact design or use safe non-form contact on InfinityFree.

### Sequence diagram (editable Mermaid source)
    sequenceDiagram
        actor Visitor
        participant Selector as Language selector
        participant Page as Page content
        participant Document as HTML document
        Visitor->>Selector: Select language
        Selector->>Page: Load matching translations
        Selector->>Document: Set lang attribute
        Page-->>Visitor: Render translated sections and metadata

### Component diagram (editable Mermaid source)
    graph TD
        App[Single-page portfolio]
        App --> Header[Header and navigation]
        Header --> Language[Language selector]
        App --> Intro[Intro section]
        App --> Education[Education section]
        App --> Subjects[Subjects section]
        App --> Activities[Activities section]
        App --> Projects[Projects section]
        App --> Plans[Plans section]
        App --> Contact[Contact section]
        App --> Privacy[Privacy section]
        App --> Content[Translation content: kk, ru, en]
        Language --> Content

### Trade-offs
1. Single page eases navigation/language switching but can become long; use anchors and clear headings.
2. Portrait personalizes the page but needs approval; CSS/typographic art avoids publishing a photo while pending.

## Output used
Sitemap, wireframes, dictionary strategy, markers/metadata, diagrams, and trade-offs informed `docs/03_design.md` and the site.
## Problems found
InfinityFree conflicted with the requested Telegram API; personal content was not yet known.
## Changes made
Student selected Render. Implemented locale routes and server contact. Used original editorial styling; portrait remains an honest placeholder.
## Verification sources
`docs/03_design.md`, `src/app/[locale]/page.tsx`, `src/content/portfolio.ts`, student messages.

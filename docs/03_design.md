# 03 — Software design

## Sitemap

Single portfolio page with anchors: Intro, Education, Subjects, Activities, Projects & Experience, Plans, Contact, Privacy. Localized routes: `/kk`, `/ru`, `/en`; `/` selects English as the default. Every locale route keeps the same structure and offers a visible language selector.

## Wireframes

### Desktop (wide two-column editorial grid)

```text
┌────────────────────────────────────────────────────────────────────┐
│ ARUZHAN     Intro Education Subjects Work Plans Contact   KK RU EN │
├────────────────────────────────────────────────────────────────────┤
│ 01 / INTRO                                  ┌────────────────────┐ │
│ Information Systems student at KBTU         │ Masked photos      │ │
│ Short approved introduction + links         │ CSS collage        │ │
├──────────────────────────┬─────────────────────────────────────────┤
│ EDUCATION                │ SELECTED SUBJECTS                       │
├──────────────────────────┼─────────────────────────────────────────┤
│ ACTIVITIES & INTERESTS   │ PROJECTS AND EXPERIENCE                 │
├──────────────────────────┴─────────────────────────────────────────┤
│ FUTURE PLAN                                                        │
├──────────────────────────┬─────────────────────────────────────────┤
│ CONTACT                  │ PRIVACY                                 │
└──────────────────────────┴─────────────────────────────────────────┘
```

### Mobile (single column)

```text
┌─────────────────────────┐
│ ARUZHAN       MENU      │
│ KK       RU       EN    │
├─────────────────────────┤
│ INTRO + approved links  │
│ masked portrait collage │
├─────────────────────────┤
│ EDUCATION               │
│ SUBJECTS                │
│ ACTIVITIES              │
│ PROJECTS / EXPERIENCE   │
│ PLANS                   │
│ CONTACT                 │
│ PRIVACY                 │
└─────────────────────────┘
```

The page uses one column below tablet width and must fit 375px without horizontal scrolling. Language buttons remain accessible on mobile, whether in the header or an explicitly labeled menu. The three portrait files are stored at `public/portraits/portrait-1.jpg` through `portrait-3.jpg`.

## Architecture and behavior

Use Next.js App Router with locale routes and a shared page shell. Keep translation dictionaries in `src/content/{kk,ru,en}` and reusable header, locale switcher, section, project, and contact components in `src/components`. Use server-side page rendering for content and a server route for Telegram contact. Locale selection navigates to the equivalent route, updates `<html lang>`, and preserves the matching section when feasible. Contact route validates inputs, limits length, uses a honeypot, and only reads secrets from environment variables. If unconfigured, it returns an unavailable response; it never exposes secrets.

## Mermaid diagrams

### Locale and contact sequence

```mermaid
sequenceDiagram
    actor Visitor
    participant UI as Portfolio UI
    participant Route as Next.js contact route
    participant Telegram
    Visitor->>UI: Select locale (kk/ru/en)
    UI-->>Visitor: Render localized route and html lang
    Visitor->>UI: Submit contact form
    UI->>Route: POST validated fields
    Route->>Route: Validate length, email, honeypot, rate limit
    alt Server secrets configured
        Route->>Telegram: Send message using server-only token
        Telegram-->>Route: Delivery result
        Route-->>UI: Success or temporary error
    else Missing configuration
        Route-->>UI: Unavailable; provide safe alternate contact
    end
```

### Component diagram

```mermaid
graph TD
    Site[Next.js portfolio]
    Site --> Routes[Locale routes kk / ru / en]
    Routes --> Shell[Shared page shell]
    Shell --> Nav[Accessible navigation]
    Shell --> Switcher[Locale switcher]
    Shell --> Sections[Intro, education, subjects, activities]
    Shell --> Work[Projects and experience]
    Shell --> Contact[Contact form]
    Shell --> Privacy[Privacy notice]
    Routes --> Dictionaries[Locale dictionaries]
    Contact --> API[POST /api/contact]
    API --> Env[Render private environment]
    API --> TG[Telegram Bot API]
```

## Design decisions and trade-offs

1. **Localized routes vs. client-only language toggle:** localized routes provide language-specific URLs and reliable metadata but require keeping structure and translations synchronized. Shared components and dictionaries reduce duplication.
2. **Server-mediated contact vs. direct email link:** Telegram delivery avoids publishing a phone number and keeps credentials server-side, but it depends on Render configuration and needs validation and abuse controls. The form must clearly report unavailable status if not configured.
3. **Portrait collage vs. single image:** three student-supplied photos add personal context; CSS masks, offsets, and linework keep them integrated with the site's visual language.

## Reuse and assets

Use Solar Icons in a consistent bold-linear style after verifying terms and recording the exact icons in `LICENSES.md`. Avoid copying the linked reference design; the site's visual concept is an editorial study/work field journal with numbered sections, a warm neutral palette, and original layout.

# Portfolio PRD — Ariyan Ashfaque

> This document defines the product, content, and design strategy for ariyanashfaque.dev.
> It is the single source of truth for what to build and why.

---

## 1. Vision

Build a portfolio that tells the story of a **builder**, not a résumé reader. Ariyan ships enterprise software used by thousands of people across four continents — but his GitHub is intentionally quiet, his Stack Overflow account predates his GitHub by three years, and his real fingerprint is in deployed systems, not open-source stars.

The portfolio must be honest about that. It should feel like the work of someone who spends their energy on the craft, not on self-promotion. **Quiet confidence. Deep craft. Enterprise scale.**

---

## 2. Target Audience

| Reader                     | What they want to know                                                 |
| -------------------------- | ---------------------------------------------------------------------- |
| Engineering hiring manager | Can he lead a team and own architecture end-to-end?                    |
| CTO / Startup founder      | Can he build something real without handholding?                       |
| Contract client            | Does he understand my problem domain (enterprise, compliance, mobile)? |
| Peer engineer              | What does his tech depth actually look like?                           |

---

## 3. Positioning Statement

> "I build the systems behind the interface — scalable frontends, cloud backends, and the architecture that ties them together. Not just features. Platforms."

This is not a junior-to-mid portfolio. It is the portfolio of someone who has gone from individual contributor to team lead, from static pages to multi-tenant global platforms.

---

## 4. Personality Signals (Derived from Research)

### From GitHub

- **Three Google Maps repos** (Google-Maps, google-maps-current-location, capacitor-custom-google-maps) → signature skill is geospatial. This is not a checkbox, it is a deep specialism — 1000–2000 live markers, custom clustering, polygon zone management.
- **ionic7-angular17-poc** created December 2023 — both Ionic 7 and Angular 17 were brand-new. Pattern: early adopter, deliberate experimenter.
- **Pair Extraordinaire ×3, Pull Shark ×3** — active code reviewer, not a lone-wolf coder. Team mentality is real.
- **bog-pro** repo (HTML, not Angular) — he built a static showcase for enterprise work he can't share the full codebase for. Shows initiative: he finds ways to show the work even when the work is proprietary.
- Portfolio site exists at `ariyan-ashfaque.github.io/Portfolio-Master` — this is his second portfolio. He has been thinking about personal brand for a while.

### From Stack Overflow (since 2019)

- Account created 2019 — was asking Angular/Ionic questions **before he started building publicly on GitHub (2022)**. Three years of learning in the community before publishing his own code.
- Top tags: **angular, ionic4, rxjs, angularjs, node.js, ngrx-store, redux-devtools** → not a generalist "full stack" person. A deep Angular ecosystem specialist who also writes backend.
- High-quality questions (scores 4–6) — thoughtful, precise communicator who does their research before asking.
- Answers on ngrx-store, redux-devtools, ionic5 — helps others in the state-management and mobile layers where he has genuine depth.
- Reputation 163 with 9 bronze + 1 silver in ~6 years — low volume, high intention.

### From LinkedIn + Resume

- 5 years at ImpleVista → not a job-hopper. Long-horizon builder.
- Led a 10+ person squad → management credibility alongside technical credibility.
- Delivered to 4+ countries, enterprise clients (Holcim) → globally deployed software, not side projects.
- Published ML research at university → academic rigour, not just a bootcamp background.
- Uses GitHub Copilot + Claude **daily** — AI-native workflow, not AI-curious.

### Inferred Personality

- **Quiet craftsman** — ships enterprise software but doesn't broadcast it.
- **Deep specialist** — Angular/Ionic/Firebase/GCP is the core, not a jumble of frameworks.
- **Team-oriented** — led, mentored, reviewed. Not a "10x individual" stereotype.
- **Long-horizon thinker** — 5 years at one company, building the same platform from v1 to global scale.
- **Precision over verbosity** — SO questions are well-researched; code is clean.

---

## 5. Content Strategy

### Hero Section

- Opening line is a **declaration**, not a description: "From architecture to deployment."
- Supporting: Senior Software Engineer | 5+ years | Angular / Firebase / GCP
- Proof point: "Deployed to 4+ countries. Used by thousands."
- CTA: View my work / Get in touch

### About Section — Human Voice, Not LinkedIn Summary

**Do not write a LinkedIn summary. Write a first-person story.**

Narrative arc:

1. The work: what I actually do (build enterprise platforms)
2. The signature skill: Google Maps / geospatial is a real differentiator — name it explicitly
3. The community: SO since 2019, learned in public before building in public
4. The team: went from engineer to team lead to architect — in that order, on purpose
5. The tools: AI-native workflow (Copilot + Claude daily)
6. The approach: long-term ownership, not sprint-to-sprint delivery

### Projects Section — HIERARCHY (Critical)

Not a flat grid. A hierarchy that communicates weight and impact:

**Tier 1 — Flagship (full-width, hero card):**
BOG PRO by Holcim. This is the real work. Full-width card, large visual treatment, 3–4 impact metrics visible at a glance (4+ countries, thousands of users, 2022–present, 10+ tech stack). Sub-bullets visible. This card should dominate the section.

**Tier 2 — Secondary (two-column, proportional):**
AvantCare (Illuminance Solutions) and IvCommerce (ImpleVista) side by side. Smaller than Tier 1 but still full cards with descriptions and tag chips.

**Tier 3 — Research / Academic (compact row):**
Traffic Congestion Genetic Algorithm paper. A single compact horizontal card — not as prominent as a project, but visible as evidence of academic depth. 97.8–98.7% efficiency stat is the headline.

**Visual logic:** A reader's eye should follow: hero → secondary → research. The hierarchy communicates "this is where I spent my best work" without saying it.

### Experience Section

Keep the alternating timeline. Rewrite bullet points to be active and first-person:

- "Led" not "Responsibilities included"
- Numbers front-loaded ("60% improvement in delivery efficiency" → lead with the number)
- Stories, not lists where possible

### Writing & Research

Rename "Writing" to "Writing & Research". Add the SO context: contributing answers, not just building.

### Contact Section

- Email as primary CTA (already correct)
- LinkedIn, GitHub, Stack Overflow — all three
- Short, honest closer: "I'm looking for senior engineering or team lead roles where I can own the architecture, not just implement tickets."

---

## 6. Design System

### Typography

- **Headlines:** Inter Black (900) — bold, confident, maximum weight
- **Body:** Inter Regular (400), `text-align: justify` — precision, not casualness
- **Labels / metadata:** JetBrains Mono — dates, tags, section counters
- **Callout quotes / signature facts:** Inter Italic, large, teal — break the grid visually

### Visual Hierarchy Rules

1. **BOG PRO must be the largest card on any screen** — no competitor for visual weight in the projects section
2. Section numbers are decorative backgrounds (large, faint) — `0x` watermarks
3. The hero name "Ashfaque" gets the gradient; "Ariyan" stays white — asymmetric emphasis
4. Glassmorphism cards get a top border light-line on hover, not just a border-color change
5. Teal should be used sparingly — it marks **signal**, not decoration

### Color Usage

- **Teal `#1DE9B6`** — primary action, company names, active states, gradient text
- **White `#E8F5E9`** — headings
- **Muted `#7A9E8A`** — body copy, descriptions
- **Faint `#456054`** — labels, dates, metadata
- **Background `#060D09`** — near-black with a green undertone

### Animations

- Scroll-reveal: `translateY(36px)` → `translateY(0)` on viewport entry, 600ms ease-out
- Stagger project cards top-to-bottom (Tier 1 first, 80ms offset each)
- Hero name: letters or words slide in on load
- Navbar: frosted glass when `scrollY > 60px`
- Hover on project cards: `translateY(-4px)` + border-color transition

### Layout

- Max content width: 1200px, centered
- Hero: `min-height: 100dvh`, content left-anchored
- Section padding: `clamp(80px, 10vw, 140px)` vertical
- Projects: **not a grid** — a stacked hierarchy with intentional size differences

---

## 7. Technical Spec

| Concern          | Decision                                                   |
| ---------------- | ---------------------------------------------------------- |
| Framework        | Angular 21, standalone components, no NgModules            |
| Change detection | Zoneless (`provideZonelessChangeDetection`)                |
| State            | `signal()` throughout — no RxJS Subject for UI state       |
| Lazy loading     | `@defer (on viewport)` in HomeComponent                    |
| Theming          | Angular Material M3, `$cyan-palette`, custom CSS variables |
| Fonts            | Inter + JetBrains Mono via Google Fonts                    |
| Particle BG      | Custom Canvas (no external library)                        |
| Animations       | CSS transitions + IntersectionObserver scroll-reveal       |
| Data source      | Single file: `src/app/data/portfolio.ts`                   |
| Favicon          | Custom SVG inline data URI — "AA" initials in teal         |
| Analytics        | — (not in scope)                                           |
| SEO              | Meta description in `index.html`                           |

---

## 8. Content — Final Copy

### About Body Text (First-Person)

```
I've spent the last five years building one thing: software that actually ships to real people,
at real scale. Not demos. Not prototypes. Platforms.

My day-to-day is Angular and TypeScript — but what I'm really doing is designing the state layer,
the data flow, and the architecture that makes a 10-person team move without stepping on each other.
I went from writing the first component of BOG PRO to leading the squad that maintains it across
four countries.

I have a thing for maps. Three separate GitHub repos and one production platform later, I'd call
geospatial engineering a genuine speciality — not just "used Google Maps once."

Before I was building, I was asking questions on Stack Overflow. Since 2019. That's where I learned
Angular properly, where I figured out RxJS, where I got humbled by state management and then fixed it.
I still answer questions there when I can.

I use AI tools every day — Copilot and Claude in my actual workflow, not just for show. It's changed
how I review code, draft architecture docs, and debug production issues.

If there's a theme: I care about the work more than the profile.
```

### Signature Skill Callout

```
Geospatial engineering at scale:
1,000–2,000 live map markers. Custom clustering.
Polygon zone management. Offline-capable field apps.
```

### Contact Closer

```
I'm looking for senior engineering or team lead roles where I can own the architecture end-to-end —
not just implement tickets. Angular, Firebase, GCP, cross-platform mobile — these are the tools;
the real work is systems thinking.
```

---

## 9. What to Avoid

| Don't                                        | Why                                     |
| -------------------------------------------- | --------------------------------------- |
| "Passionate developer with a love for..."    | Generic. Every portfolio says this.     |
| Flat project grid where all cards look equal | Destroys the hierarchy signal           |
| Skills section that lists 40+ technologies   | Looks desperate, not deep               |
| Using Angular's default favicon              | Screams "I used a template"             |
| Text-align: left for body copy               | Makes the page feel casual, not precise |
| Animations that play every time you scroll   | Annoying after the first visit          |
| "Results-driven professional"                | LinkedIn template language              |

---

## 10. Definition of Done

- [ ] Visitor can identify Ariyan's #1 skill within 3 seconds of landing
- [ ] BOG PRO is unmistakably the flagship project
- [ ] The about section sounds like a person, not a job application
- [ ] All three social links present (LinkedIn, GitHub, Stack Overflow)
- [ ] Custom favicon — no Angular icon
- [ ] Text-align: justify on all body copy
- [ ] Mobile responsive at 375px
- [ ] Dark mode default, light mode toggle working
- [ ] All content editable from `portfolio.ts` alone
- [ ] Build passes `ng build` with zero errors

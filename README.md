# Ariyan Ashfaque — Portfolio

A unique personal portfolio website built with **Angular 21** and **Angular Material** (M3). Features a custom emerald/teal dark theme, glassmorphism cards, particle canvas background, custom cursor, scroll-reveal animations, and a fully responsive layout.

## Tech stack

| Layer             | Technology                                                                  |
| ----------------- | --------------------------------------------------------------------------- |
| Framework         | Angular 21 (standalone components, no NgModules)                            |
| UI Library        | Angular Material 3 (custom `$cyan-palette` theme)                           |
| Routing           | Angular Router with lazy-loaded `HomeComponent` + `@defer` viewport loading |
| State / Animation | Angular Animations, `signal()`-based theme service                          |
| Styling           | SCSS with custom CSS variables — dark-first, light mode toggle              |
| Fonts             | Inter (UI) + JetBrains Mono (code/labels)                                   |
| Background        | Custom Canvas particle effect (no external library)                         |

## Project structure

```
src/
├── app/
│   ├── core/services/
│   │   └── theme.service.ts        ← dark/light mode signal service
│   ├── data/
│   │   └── portfolio.ts            ← ALL content lives here
│   ├── features/
│   │   ├── hero/                   ← Full-screen canvas particle section
│   │   ├── about/                  ← Bio + skill chips grid
│   │   ├── experience/             ← Custom alternating timeline
│   │   ├── projects/               ← Bento-grid card layout
│   │   ├── education/              ← Glass card
│   │   ├── writing/                ← Articles & research list
│   │   ├── contact/                ← Social links + email CTA
│   │   └── home/                   ← Orchestrates sections with @defer
│   └── shared/components/
│       ├── glass-card/             ← Reusable glassmorphism card
│       ├── section-wrapper/        ← Section frame with label + title
│       └── scroll-reveal/          ← IntersectionObserver directive
└── styles.scss                     ← Global theme, CSS variables, utilities
```

## Quick start

**Prerequisites:** Node.js ≥ 18, Angular CLI ≥ 21

```bash
# 1. Clone / open the project
cd portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
ng serve
# → http://localhost:4200
```

## Update content

All portfolio content is in one file — **`src/app/data/portfolio.ts`**. Edit the exported constants:

| Export       | What it controls                                    |
| ------------ | --------------------------------------------------- |
| `PERSONAL`   | Name, title, tagline, email, location, social links |
| `SKILLS`     | Skill chips shown in the About section              |
| `EXPERIENCE` | Work history timeline                               |
| `PROJECTS`   | Bento-grid project cards                            |
| `EDUCATION`  | Education entries                                   |
| `WRITING`    | Articles / research list                            |

> **GitHub URL:** Search for `YOUR_GITHUB_USERNAME` in `portfolio.ts` and `contact.component.ts` and replace with your real GitHub profile URL.

## Add your resume PDF

Place your resume PDF at `src/assets/resume.pdf` — the navbar "Resume" download button links to it.

```bash
mkdir -p src/assets
cp ~/Downloads/your-resume.pdf src/assets/resume.pdf
```

## Production build

```bash
ng build
# Output in dist/portfolio/browser/
```

## Theme customization

Edit the CSS custom properties at the top of `src/styles.scss` to change colors. The dark and light mode palettes are in `:root` and `html.light-mode` respectively.

The Angular Material M3 palette is set in the `mat.theme()` mixin — swap `mat.$cyan-palette` for any of the available palettes: `$red`, `$green`, `$blue`, `$yellow`, `$magenta`, `$orange`, `$chartreuse`, `$spring-green`, `$azure`, `$violet`, `$rose`.

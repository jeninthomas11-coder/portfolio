# Jenin Thomas.M — Personal Portfolio

A responsive, accessible personal portfolio website for **Jenin Thomas.M** built with **React**, **JavaScript**, and **Vite**, following a light-mode design system with white backgrounds, soft gray surfaces, and Royal Blue & Indigo accents.

All portfolio content is sourced directly from [reference/Jenin_Thomas_Resume.pdf](./reference/Jenin_Thomas_Resume.pdf), and the design specification is documented in [design-system/jenin-thomas-portfolio/MASTER.md](./design-system/jenin-thomas-portfolio/MASTER.md).

## Features

- **Modern Light Design System:** Clean white (`#FFFFFF`) and soft slate (`#F8FAFC`) surfaces paired with Royal Blue (`#2563EB`) and Indigo (`#4F46E5`) accents, `Space Grotesk` headings, `DM Sans` body text, and `JetBrains Mono` technical labels.
- **Interactive 3D Animations:**
  - Ambient rotating 3D translucent glass cube in the Hero section.
  - Pointer-tracking 3D perspective tilt (`Tilt3D`) with layered Z-depth on the Hero profile card, skill cards, and project architecture diagram.
  - Subtle 3D scroll-reveal transitions, with full support for `prefers-reduced-motion: reduce`.
- **Responsive Navigation:** Sticky glassmorphic header with active-section highlighting on desktop and a portalized slide-over mobile navigation drawer with `Escape` key and focus-return support.
- **Accessible & Semantic UI:** Skip-to-content link, visible `:focus-visible` outlines, WCAG-compliant text contrast, `@phosphor-icons/react` vector icons, and one-click email copy feedback.

## Portfolio Sections

1. **Home (`#home`):** Hero introduction, role summary, primary CTAs, social links, and 3D developer profile card.
2. **About (`#about`):** Career objective alongside core strengths (*Problem Solving* and *Logical Thinking*).
3. **Skills (`#skills`):** Skill cards for **Python**, **C**, **AI Tools**, **Git**, and **VS Code**.
4. **Projects (`#projects`):** Featured project showcase for **Intelligent Remote Car Concept** with an interactive 3D architecture diagram (*Real-Time Video Stream → Object Detection → Remote Car Software*) and technology tags.
5. **Education (`#education`):** Timeline entry for **B.Tech – Information Technology**, **SRM Institute of Science and Technology** (**CGPA: 8.2**).
6. **Certifications (`#certifications`):** **Hackathon Coding – SRM Institute of Science and Technology**.
7. **Achievements (`#achievements`):** **National Level Conference Participation** conducted by **Surya Group of Institutions, Vikravandi**.
8. **Contact (`#contact`):** Verified email (`jeninthomas111@gmail.com`) with copy button, LinkedIn, GitHub, and phone link, plus a full navigation footer.

## Tech Stack

- **Framework:** React 19 (JavaScript)
- **Build Tool:** Vite 6
- **Icons:** `@phosphor-icons/react`
- **Styling:** CSS Modules / component stylesheets with CSS custom properties (`tokens.css`)

## Project Structure

```text
├── design-system/
│   └── jenin-thomas-portfolio/
│       └── MASTER.md              # UI/UX Pro Max design system specification
├── reference/
│   └── Jenin_Thomas_Resume.pdf    # Resume source of truth
├── src/
│   ├── components/
│   │   ├── About.jsx / About.css
│   │   ├── Contact.jsx / Contact.css
│   │   ├── Credentials.jsx / Credentials.css
│   │   ├── Footer.jsx / Footer.css
│   │   ├── Hero.jsx / Hero.css
│   │   ├── Navbar.jsx / Navbar.css
│   │   ├── Projects.jsx / Projects.css
│   │   ├── Skills.jsx / Skills.css
│   │   └── Tilt3D.jsx / Tilt3D.css
│   ├── data/
│   │   └── portfolioData.js       # Structured resume data
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useRevealOnScroll.js
│   ├── styles/
│   │   ├── global.css
│   │   └── tokens.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended) and npm

### Installation & Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

### Production Build

```bash
# Build optimized production assets into dist/
npm run build

# Preview the production build locally
npm run preview
```

## Contact

- **Email:** [jeninthomas111@gmail.com](mailto:jeninthomas111@gmail.com)
- **LinkedIn:** [linkedin.com/in/jenin-thomas-34616383](https://www.linkedin.com/in/jenin-thomas-34616383)
- **GitHub:** [github.com/jeninthomas](https://github.com/jeninthomas)

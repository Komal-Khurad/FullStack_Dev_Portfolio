# Komal Khurad — Full-Stack Developer Portfolio

A kinetic developer portfolio and freelance showcase for a full-stack engineer with 5+ years of MERN, Node.js, and TypeScript experience. It presents selected projects, engineering case studies, services, and pricing in an interactive, responsive interface.

## Live Demo & Preview

- **Live deployment:** _Add the deployed site URL._
- **Preview screenshot:** _Add a screenshot, for example `public/portfolio-preview.png`._

## Features

- **Interactive hero terminal:** Plays a typewriter-style profile initialization and accepts `help`, `stack`, `projects`, and `contact` commands.
- **Data-driven Bento Grid:** Project cards, filters, case study content, services, and pricing are populated from the typed schema and portfolio data in `src/data/portfolioData.ts`. Add a project entry there without changing the display components.
- **Editorial case study drawer:** Opens as a slide-over and presents each project’s business challenge, engineering approach, architecture when available, outcomes, technology stack, role, and timeline.
- **Dual-currency pricing:** Visitors can switch displayed prices between INR and USD.
- **Motion and interaction:** Framer Motion powers scroll-linked progress and section reveals, spring interactions, and project-card transitions. Cards also use cursor-driven tilt and spotlight effects.
- **Keyboard controls:** Press `Ctrl+K` (or `⌘K` on macOS) to open the project command palette. Press `Esc` to close the palette or case study drawer.
- **Contact shortcuts:** Footer links open LinkedIn and GitHub in a new tab; visitors can open an email draft or copy the email address.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Project Structure

```text
src/
├── components/
│   ├── BentoGrid.tsx        # Project grid, services, pricing, and case study drawer
│   ├── CommandPalette.tsx   # Keyboard-accessible project filter palette
│   └── HeroSection.tsx      # Hero content, animated terminal, and tech badges
├── data/
│   ├── portfolioData.ts     # Typed profile, project, service, and pricing data
│   └── projectFilters.ts    # Project filter definitions
├── index.css                # Tailwind import and global base styles
├── App.tsx                  # Page composition and footer contact links
└── main.tsx                 # React application entry point
```

## Add a Project

Add a new object to the `projects` array in `src/data/portfolioData.ts`, following the `Project` interface defined in that file. Provide the project’s summary, challenge, approach, stack, results, links, category, and Bento size. `outcomes` and `architecture` are optional. The grid and case study drawer render project entries from this data.

## Local Development

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Create a production build (including the TypeScript project check):

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

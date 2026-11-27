# Keshov Dhanuka — Developer Portfolio

**Full Stack Developer | AI Applications | DSA**

B.Tech Information Technology · 3rd Year, 5th Semester · Expected Graduation 2028

Live website: (https://portfoliokeshav-liart.vercel.app/)

---

## Overview

Personal portfolio built with React 19, TypeScript, Tailwind CSS 4 and Vite. Sections: Hero, About, Achievements (2× Hackathon Finalist), Technical Stack, Projects (including LineZero, currently in progress), Experience & Learning and Contact.

Highlights: native cursor with proper pointer/hover feedback, smooth anchor scrolling, observer-based active navigation and scroll reveals (no scroll listeners), reduced-motion support, and a fully responsive layout.

## Editing content

All content lives in `src/data/`:

- `profile.ts` – name, headline, summary, contact details, learning items
- `achievements.ts` – hackathons (statuses exactly as on the CV)
- `skills.ts` – categorized technical stack
- `projects.ts` – projects; add `github` / `live` URLs to show the buttons (they are hidden when a URL is not set)

## Structure

```text
src/
├── components/   Navbar, Hero, About, Achievements, Skills, Projects, Learning, Contact, Footer, Reveal
├── data/         profile, achievements, skills, projects
├── hooks/        useActiveSection, useCopy
├── App.tsx
├── main.tsx
└── index.css
public/           Keshov_Dhanuka_CV.pdf
```

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # type check (tsc --noEmit)
npm run build
npm run preview
```

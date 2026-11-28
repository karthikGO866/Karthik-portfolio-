# KARTHIK.DEV — Developer Portfolio

Personal developer portfolio for **Karthik G. O.** (Junior Software Developer | Python Developer | Frontend Developer), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion (`motion/react`), Three.js, and Express.

## Features

- **Sticky Navigation & Active Section Tracking**: `KARTHIK.DEV` brand wordmark, section links (`Home`, `About`, `Skills`, `Projects`, `GitHub`, `Dashboard`, `Contact`), active scroll tracking, scroll progress indicator, mobile menu drawer, and `Download Resume` CTA.
- **Hero & Lazy-Loaded 3D Workspace**: Interactive procedural Three.js developer laptop & code symbols with mouse parallax, mobile touch-drag interaction, `prefers-reduced-motion` support, and a static WebGL fallback.
- **About & Education**: Academic record (`BSc Computer Science`, `CGPA: 7.87`), `Python Programming Certificate — REVA University`, and animated profile metrics.
- **Technical Skills & Currently Learning**: Category filters (`Frontend`, `Backend`, `Database`, `Tools`, `Specialized`) and an easily editable `Currently Learning` roadmap.
- **Featured Projects & Detailed Case Studies**: Interactive filtering (`All Projects`, `Python`, `Web Development`, `3D Projects`) and full 7-part detail modals covering problem, objective, technologies, implemented features, work-in-progress items, challenges, and future improvements.
- **Cached GitHub REST API Integration**: Live public profile and repository data for `@karthikGO866` with 5-minute session caching, loading skeletons, empty states, and rate-limit fallback.
- **Developer Dashboard**: Verified technical overview displaying education, certification, project counts/status, live GitHub repository count, categorized stack, and development roadmap.
- **Interactive Developer CLI**: Client-side terminal supporting `help`, `about`, `skills`, `projects`, `education`, `contact`, and `clear`.
- **Resume Center & Job-Focused Contact**: Live resume preview, browser PDF export (`Karthik_GO_Resume.pdf` via `jsPDF`), print support, and validated contact form (`POST /api/contact` with honest `mailto:` fallback when server email delivery is unconfigured).

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Verify TypeScript types and production bundle:

```bash
npm run lint
npm run build
```

# Portfolio — MVP Roadmap

> This roadmap is a living document. Update it as scope clarifies.

## Goal

A polished, nature-themed developer portfolio that showcases work through smooth scroll animations and an immersive forest-inspired design. MVP delivers a complete portfolio experience with hero section, project showcase, skills display, and contact form.

---

## M1 — Foundation & Design System <a name="m1"></a>

### In Progress <a name="m1-doing"></a>

### To Do <a name="m1-todo"></a>

### Blocked <a name="m1-blocked"></a>

### Completed <a name="m1-done"></a>

- [x] `1DS.1` Set up React Router v7 with TypeScript strict mode
- [x] `1DS.2` Configure Tailwind v4 with custom CSS variables (forest colour palette)
- [x] `1DS.3` Implement typography system (Inter + JetBrains Mono via `@theme`)
- [x] `1DS.4a` Create UI component structure (`Button`, `Card`, `Badge`, `SectionWrapper`)
- [x] `1DS.5` Set up Framer Motion with reduced motion support (`useReducedMotion`)
- [x] `1DS.4c` Create section components (`Hero`, `About`, `Projects`, `Skills`, `Contact`)
- [x] `1DS.4b` Create layout component (`Nav.tsx`) — Footer intentionally omitted; name in Nav scrolls to top

---

## M2 — Core Sections & Navigation <a name="m2"></a>

### In Progress <a name="m2-doing"></a>

### To Do <a name="m2-todo"></a>

### Blocked <a name="m2-blocked"></a>

### Completed <a name="m2-done"></a>

- [x] `2NA.3` Scroll-driven background colour transitions (`useSectionBackground` + `BackdropAnimator`)
- [x] `2SC.1` Build Hero section — name, tagline, CTAs
- [x] `2SC.2` Create About section — short story, values, photo placeholder
- [x] `2SC.3` Implement Projects section — card grid using `Card` + `Badge`
- [x] `2SC.4` Add Skills section — tech stack display
- [x] `2SC.5` Build Contact section — form with Zod validation + Resend action stub
- [x] `2NA.2` Assemble home route — all sections, `BackdropAnimator`, `useSectionBackground`
- [x] `2NA.1` Create sticky Nav — transparent over Hero, scroll-driven background, active section dot indicator, GitHub icon

---

## M3 — Content & Polish <a name="m3"></a>

### In Progress <a name="m3-doing"></a>

### To Do <a name="m3-todo"></a>

### Blocked <a name="m3-blocked"></a>

### Completed <a name="m3-done"></a>

- [x] `3CP.4` Add mobile hamburger navigation — expand `Nav.tsx` with full-screen overlay menu
- [x] `3CP.2` Populate real project and skills data in TypeScript content files
- [x] `3CP.5` Contact delivery — replaced form + Resend with mailto link and social links
- [x] `3CP.1` Project detail view — implemented as `ProjectModal` rather than separate route
- [x] `3CP.6` Asset optimisation — `width`/`height`/`loading` attrs on headshot; no other heavy assets
- [x] `3CP.3` Entrance animations verified — scroll transitions and section background colours confirmed

---

## M4 — Launch Ready <a name="m4"></a>

### In Progress <a name="m4-doing"></a>

### To Do <a name="m4-todo"></a>

- [ ] `4LR.4` Cross-browser testing — include iOS Safari body scroll lock: `overflow: hidden` on `body` doesn't fully stop touch scrolling behind the modal or mobile menu (`useBodyScrollLock`)

### Blocked <a name="m4-blocked"></a>

### Completed <a name="m4-done"></a>

- [x] `4LR.1` Vercel deployment — live at david-ogden.vercel.app (SPA mode + vercel.json rewrites)
- [x] `4LR.2` Environment variables — no secrets required; task closed
- [x] `4LR.6` SEO — OG tags, Twitter card, SVG favicon (DO initials) added
- [x] `4LR.5` Accessibility audit — dialog ARIA, focus management, nav landmarks, decorative SVG aria-hidden, anchor links, Button focus ring offset
- [x] `4LR.3` Bundle analysis — removed unused deps (resend, zod, @react-router/serve); `isbot` and `@react-router/node` were later restored to fix the Vercel build (`24d8ad1`)

---

## M5 — Maintenance <a name="m5"></a>

### In Progress <a name="m5-doing"></a>

### To Do <a name="m5-todo"></a>

- [ ] `5MT.3` Fix copy typos — "promotingclear" (About), "best reached my email" (Contact), "assisit" and "PostgeSql" (`content/projects.ts`)

### Blocked <a name="m5-blocked"></a>

### Completed <a name="m5-done"></a>

- [x] `5MT.1` Housekeeping (PR #1) — fixed placeholder GitHub URL in Nav, removed `app/welcome/` scaffold, removed Docker setup and broken `start` script, replaced template README, marked `docs/spec.md` as historical
- [x] `5MT.2` Remove duplicate code (PR #2) — shared `components/icons`, `SectionHeading`, `scrollToSection` helper; section state passed via outlet context instead of a second `useSectionBackground` call; `useBodyScrollLock` with lock counter (fixes page scrolling behind modal after closing mobile menu); removed unused `--color-section-*` CSS variables

---

## Out of Scope (for MVP)

- Blog/articles section
- Admin dashboard for content management
- Multi-language support
- Advanced analytics integration
- PWA features (offline, install)
- Advanced animations beyond scroll and entrance effects
- Third-party integrations beyond email
- A/B testing or personalisation features

---

## Progress Map <a name="map"></a>

```mermaid
graph LR
  subgraph M4["M4 — Launch Ready"]
    4LR.4["4LR.4\nCross-browser"]:::open
  end

  subgraph M5["M5 — Maintenance"]
    5MT.3["5MT.3\nCopy typos"]:::open
  end

  classDef blocked fill:#f9f,stroke:#c0c,color:#000
  classDef open fill:#9f9,stroke:#0a0,color:#000
  classDef done fill:#ccc,stroke:#999,color:#555
```

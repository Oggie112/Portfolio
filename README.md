# Portfolio

David Ogden's developer portfolio: a single-page site with a dark, forest-toned design. The background colour shifts as you scroll between sections.

Live at [david-ogden.vercel.app](https://david-ogden.vercel.app).

## Stack

- React 19 + React Router v7 (framework mode, SPA: `ssr: false`)
- TypeScript (strict)
- Tailwind CSS v4
- Framer Motion
- Vite
- Deployed on Vercel

## Getting started

```bash
npm install
npm run dev        # dev server with HMR at http://localhost:5173
npm run typecheck  # generate route types and run tsc
npm run build      # static output in build/client
```

## Editing content

Projects and skills live in typed TypeScript files. You don't need a CMS:

- `app/content/projects.ts`
- `app/content/skills.ts`

## Adding a section

1. Wrap the section in `SectionWrapper` with a unique `id`. This sets the `data-section` attribute that the scroll observer watches.
2. Add a background colour for that `id` to `SECTION_COLORS` in `app/hooks/useSectionBackground.ts`.
3. If the section should appear in the nav, add it to `NAV_LINKS` in `app/components/layout/Nav.tsx`.

## Deployment

Vercel serves `build/client`, and `vercel.json` rewrites every path to `index.html`. No environment variables are needed.

## Documentation

- [MVP roadmap](docs/roadmaps/mvp.md): current status and remaining work
- [Architecture decisions](docs/adrs/)
- [Original design spec](docs/spec.md): partly historical, see the note at the top

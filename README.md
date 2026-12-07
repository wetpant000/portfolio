# K Vijay Kumar Swamy — Portfolio

**Live:** https://kvijaykumar.vercel.app

A gamified developer portfolio built with **Next.js**, styled neo-brutalist (cream paper, ink outlines, hard shadows, yellow highlights) in light and dark. It opens on an animated, dithered ASCII ocean, and scrolling down is a dive: every section is a deeper ocean zone with its own ASCII scene.

## Highlights

- **ASCII ocean hero**: an animated scene drawn in characters with ordered (Bayer) dithering. Fish follow the cursor, jellyfish pulse, a turtle glides and a crab scuttles across the seabed.
- **Player card and XP HUD**: a centred player card with level, open-to-work status, degree-progress XP bar and a resume button. A sticky HUD shows XP and depth as you scroll.
- **Deep-dive backdrops**: shallows, kelp forest, shipwreck, treasure cave, twilight and midnight zones, the abyss and the sea floor, each animated only while on screen.
- **Stage 1 · Select Player**: portrait, lore, stats, attribute bars, perks and education "save points".
- **Stage 2 · Inventory**: every skill in one bag, with real brand logos and colour-coded categories.
- **Stage 3 · Level Select**: projects as game cartridges that load onto a CRT screen with demo videos and screenshots: Blu Visual Teacher, ProofLedger, GrowthLens, Agent Bazaar and asci.
- **Stage 4 · Trophy Room**: pixel-art achievement badges, an "achievement unlocked" toast and a hackathon log.
- **Stage 5 · Library**: an animated bookshelf synced from Goodreads. Click a spine to open the book and its blurb.
- **Stage 6 · Journal**: blog posts synced from Blogger, with an in-site reader.
- **Bonus Stage · Bug Hunt**: squash bugs, spare the features, beat your high score.
- **Light and dark themes**, a pause-menu style mobile navigation, and reduced-motion support.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, Inter and JetBrains Mono |
| Icons | Simple Icons (brand logos), Lucide |
| Data | Goodreads bookshelf widgets and the Blogger JSON feed, revalidated hourly (ISR) |
| Analytics | Vercel Web Analytics |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production build
```

## Editing content

| What | Where |
| --- | --- |
| Name, bio, links, stats, skills, projects, education, achievements, hackathon log | `src/data/profile.ts` |
| Project screenshots and demo videos | `public/projects/<project>/` |
| Resume link (opens the PDF on Google Drive) | `links.resume` in `src/data/profile.ts` |
| Extra books, status/rating overrides and book blurbs | `src/data/books.ts` |
| Blog posts to leave off the site | `HIDDEN` in `src/lib/blog.ts` |
| Portrait photo | `src/assets/vijay.jpg` |
| Favicon and app icons | `src/app/icon.png`, `src/app/apple-icon.png`, `src/app/favicon.ico` |
| Theme colours | `src/app/globals.css` |

Books come from the Goodreads **read** and **currently-reading** shelves. Posts come from [kvijaykumars.blogspot.com](https://kvijaykumars.blogspot.com/). Both refresh on the live site about once an hour.

## Project structure

```
src/
├─ app/                 # layout, page, global styles, icons
├─ components/
│  ├─ AsciiFish.tsx     # the dithered ASCII ocean (hero)
│  ├─ AsciiBackdrop.tsx # the deep-dive scene behind each section
│  ├─ game/             # HUD, level select, inventory, bookshelf, journal, Bug Hunt…
│  └─ sections/         # page sections (Character, Skills, Quests…)
├─ data/                # editable content
└─ lib/                 # Goodreads and Blogger fetchers
```

## Links

- Live site: https://kvijaykumar.vercel.app
- GitHub: [@wetpant000](https://github.com/wetpant000)
- LinkedIn: [k-vijay-kumar](https://www.linkedin.com/in/k-vijay-kumar-56391b278/)
- Blog: [kvijaykumars.blogspot.com](https://kvijaykumars.blogspot.com/)
- Goodreads: [Vijay](https://www.goodreads.com/user/show/190059949-vijay)

# D3 Playground

A lightweight React + Vite workspace to track and branch D3 visualization experiments. Everything is stored locally in your
browser so you can brainstorm, duplicate, and annotate ideas quickly.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (defaults to http://localhost:5173).

## What you can do now

- **Home overview** – see the most recent explorations and the full catalog.
- **Experiment detail** – view the title, visualization summary, meta (data sources, tools, runtime notes), description, and a
  chronological commentary feed.
- **Branching** – duplicate any experiment into a new branch with prefilled fields for quick iteration.
- **New experiments** – capture a fresh idea with tags, meta, and a visualization summary.

All content is seeded from `src/data/seedExperiments.js` and automatically saved to `localStorage` after you make edits.

## Next steps

- Swap the visualization placeholder for a real D3 component per experiment.
- Hook the experiment state up to a lightweight API if you want to sync across devices.
- Add file/image uploads for chart snapshots.

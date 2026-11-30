# Personal website

Built with [Astro](https://astro.build). Deploys to GitHub Pages automatically when `main` changes.

## Run it locally

```sh
npm install
npm run dev     # http://localhost:4321/PersonalWebsite
```

## Where things live

| To change | Edit |
| --- | --- |
| Bio, links, news, research areas | `src/data/site.ts` |
| Photo | add `public/photo.jpg`, then set `photo` in `src/data/site.ts` |
| CV | add `public/cv.pdf` |
| Projects | `src/content/projects/*.md` |
| Paper notes | `src/content/reading/*.md` |
| Notes (jazz, Overwatch, research) | `src/content/notes/*.md` |
| Colors and fonts | `src/styles/global.css` |

Add `draft: true` to any file's front matter to hide it.

### Add a paper

Create `src/content/reading/<short-name>.md`:

```md
---
title: Paper title
authors: Lastname et al.
year: 2024
venue: ISMIR 2024        # optional
link: https://arxiv.org/abs/...   # optional
area: mir                # mir | dmi | brain
takeaway: One sentence shown in lists.
read: 2026-12-01
---

## Summary
## My take
## Open questions
```

### Add a note

Create `src/content/notes/<short-name>.md` with `title`, `topic` (`jazz`, `overwatch`, `research` or `other`) and `updated`.

## Custom domain

When you buy a domain, set `site` to it and `base` to `'/'` in `astro.config.mjs`, add `public/CNAME` containing the domain, and add the domain under the repo's Settings → Pages.

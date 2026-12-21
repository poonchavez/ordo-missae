---
layout: ../layouts/MarkdownPageLayout.astro
title: Documentation — Ordo Missæ
description: How to read, edit, and build the Ordo Missæ catalog.
---

# Ordo Missæ

A digital catalog of the Order of Holy Mass in the Latin-Western Rite liturgies, with separate English and Latin collections. Book texts are plain Markdown files under `src/content/`, so they can be edited without MDX syntax. MDX remains available for richer content when needed.

## Technologies

- **Astro** — framework for building the site and generating static pages.
- **JavaScript** and **TypeScript** — used for client-side behavior, Astro
  configuration, and content configuration.
- **Markdown** and **MDX** — formats for the liturgical texts and richer
  content; MDX support is provided by `@astrojs/mdx`.
- **CSS** and **Tailwind CSS 4** — used to style the site, with Tailwind
  integrated through Vite.
- **Vite** — development server and build tooling used by Astro.
- **Node.js** and **npm** — runtime and package manager for development and
  builds.
- **Docker** and **nginx** — used to build and serve the production static
  site as a container.

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Docker

```sh
docker build -t ordo-missae .
docker run --rm -p 8080:80 ordo-missae
```

## Live preview

The site will be available at `http://localhost:8080`.

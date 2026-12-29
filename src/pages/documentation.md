---
layout: ../layouts/MarkdownPageLayout.astro
title: Documentation — Ordo Missæ
description: How to read, edit, and build the Ordo Missæ catalog.
---

# Ordo Missæ

<nav class="docs-toc" aria-label="Table of contents">
  <p class="docs-toc-heading">Table of contents</p>
  <ul>
    <li><a href="#about-this-project">About this project</a></li>
    <li><a href="#current-collection">Current collection</a></li>
    <li><a href="#mass-text-credits">Mass text credits</a></li>
    <li><a href="#technology-stack">Technology stack</a></li>
    <li><a href="#basic-system-requirements">Basic system requirements</a></li>
    <li><a href="#getting-started">Getting started</a></li>
    <li><a href="#adding-or-editing-book-content">Adding or editing book content</a></li>
    <li><a href="#contributing-and-collaborating">Contributing and collaborating</a></li>
    <li><a href="#project-structure">Project structure</a></li>
    <li><a href="#commands">Commands</a></li>
    <li><a href="#readme-synchronization">README synchronization</a></li>
    <li><a href="#docker">Docker</a></li>
    <li><a href="#cloudflare-pages-deployment">Cloudflare Pages deployment</a></li>
    <li><a href="#github-pages-workflow">GitHub Pages workflow</a></li>
    <li><a href="#license">License</a></li>
  </ul>
</nav>

## About this project

**Ordo Missæ** is a digital archive website and reference library dedicated to preserving, documenting, and presenting editions of the Order of Holy Mass within the Roman Catholic Latin Rite liturgical tradition. The project aims to bring together liturgical texts from different editions and historical periods in a single, accessible digital collection, providing a resource for the study, consultation, and appreciation of the Roman Rite.

The website provides complete liturgical texts alongside placeholder entries for additional books and editions that will be added to the collection in the future. Each book is presented in a structured and consistent format, with an emphasis on readability, accessibility, and ease of reference. The collection is intended to grow progressively as further editions and resources are digitized and incorporated.

Built with Astro, the website uses a static site architecture to deliver a lightweight, fast, and accessible browsing experience. All book contents are maintained as individual Markdown files, independently of the website's layout and styling. This separation of content and presentation makes the collection easier to maintain, update, and expand while ensuring consistency throughout the archive.

Through this approach, Ordo Missæ seeks to establish a growing digital repository of the liturgical heritage of the Roman Catholic Church, making the texts of the Order of Holy Mass more readily accessible to clergy, liturgical scholars, researchers, and the wider Catholic community.

## Current collection

<table class="collection-table" aria-label="Current Mass text collection">
  <thead>
    <tr>
      <th scope="col">Rite</th>
      <th scope="col">Language</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td data-label="Rite">Novus Ordo</td>
      <td data-label="Language">English</td>
    </tr>
    <tr>
      <td data-label="Rite">Novus Ordo</td>
      <td data-label="Language">Latin</td>
    </tr>
    <tr>
      <td data-label="Rite">Novus Ordo</td>
      <td data-label="Language">Italian</td>
    </tr>
    <tr>
      <td data-label="Rite">Novus Ordo</td>
      <td data-label="Language">Chinese</td>
    </tr>
    <tr>
      <td data-label="Rite">Tridentine Rite</td>
      <td data-label="Language">Latin</td>
    </tr>
    <tr>
      <td data-label="Rite">Anglican Ordinariate Use</td>
      <td data-label="Language">English</td>
    </tr>
    <tr>
      <td data-label="Rite">Ambrosian Rite</td>
      <td data-label="Language">Latin</td>
    </tr>
    <tr>
      <td data-label="Rite">Lyonese Rite</td>
      <td data-label="Language">Latin</td>
    </tr>
    <tr>
      <td data-label="Rite">Sarum Rite</td>
      <td data-label="Language">Latin</td>
    </tr>
  </tbody>
</table>

## Mass text credits

The following sources are credited for the Mass texts presented in this
collection:

- [**Divinum Officium: Sancta Missa Comparation**](https://divinumofficium.com/) — English and Latin Novus
  Ordo, Tridentine Rite, Ambrosian Rite, and Sarum Rite.
- [**Civitas Dei: Missale Lugdunense**](https://civitas-dei.eu/lugdonensis.html) —
  Lyonese Rite.
- [**The Order of Mass - https://ordinariateexpats.wordpress.com/**](https://ordinariateexpats.wordpress.com/wp-content/uploads/2015/12/divine-worship-ordo-missae-as-in-the-missal-2015.pdf) — Anglican Ordinatiate use
- [**彌撒程序及經文：聖瑪加利大堂**](https://smc.catholic.org.hk/order_of_mass/) —
  Chinese Novus Ordo.
- [**Rito della Messa - www.maranatha.it**](https://www.maranatha.it/RitoMessa/messapage.htm) - Italian Novus Ordo

## Technology stack

- **Astro** generates the static pages and manages the content collections.
- **JavaScript** and **TypeScript** support site behavior and configuration.
- **Markdown** and **MDX** are used for book content; MDX is provided by
  `@astrojs/mdx`.
- **CSS**, **Tailwind CSS 4**, and **Vite** provide styling and build tooling.
- **Node.js** and **npm** are used for development and production builds.
- **Docker** and **nginx** can serve the built site as a container.

## Basic system requirements

Install Node.js **22.23.4 or newer** and npm before working on the project.
Astro’s current toolchain requires this minimum version, and the GitHub Actions
build uses Node.js 22.23.4. Check your installed versions with:

```sh
node --version
npm --version
```

## Getting started

Clone the repository and move into the project directory:

```sh
git clone https://github.com/poonchavez/ordo-missae.git
cd ordo-missae
```

Install the project dependencies, then start the local development server:

```sh
npm ci
npm run dev
```

Open `http://localhost:4321` in your browser. Astro refreshes the page as you
edit files. Stop the development server by pressing `Ctrl+C` in the terminal.

To check the production build locally, run:

```sh
npm run build
npm run preview
```

The build output is written to `dist/`. The preview server prints its local URL
in the terminal; use it to inspect the built site before publishing.

## Adding or editing book content

Book files are organized by collection:

- `src/content/novusordo-eng/` contains the English-Novus Ordo Ordinary of Mass.
- `src/content/novusordo-lat/` contains the Latin-Novus Ordo Ordinary of Mass.
- `src/content/novusordo-ita/` contains the Italian-Novus Ordo Ordinary of Mass placeholder.
- `src/content/novusordo-chi/` contains the Chinese Novus Ordo placeholder.
- `src/content/tridentine/` contains the Tridentine Rite placeholder; its text is to be added.
- `src/content/anglican-ordinariate-use/` contains the Anglican Ordinariate Use placeholder; its text is to be added.
- `src/content/ambrosian/` contains the Ambrosian Rite placeholder; its text is to be added.
- `src/content/lyonese/` contains the Lyonese Rite placeholder; its text is to be added.
- `src/content/sarum/` contains the Sarum Rite placeholder; its text is to be added.

Add a `.md` or `.mdx` file to the appropriate directory. Each book needs
frontmatter with the following fields, for example:

```yaml
---
title: "Order of Mass"
description: "The Ordinary of the Mass in English."
language: "English"
riteLabel: "Novus Ordo"
edition: "English edition"
---
```

Write the book text below the closing `---`. Markdown headings and paragraphs
structure the content; leave a blank line between paragraphs for clear spacing.
The filename becomes part of the book's URL.

## Contributing and collaborating

Contributions are very welcome, including the Mass texts, source and edition details,
corrections, translations, documentation, and improvements to the website.
For a question or proposed change, please open a GitHub issue; for a direct
contribution, submit a pull request to the repository.

You can contribute from your local machine by forking the repository on
[GitHub](https://github.com/poonchavez/ordo-missae/fork), then cloning your
fork. A fork lives in your GitHub account; cloning it creates a working copy
on your computer:

```sh
git clone https://github.com/YOUR-USERNAME/ordo-missae.git
cd ordo-missae
git switch -c my-contribution
npm ci
```

Add or edit book texts in the appropriate `src/content/` collection. See the
[book content guide](#adding-or-editing-book-content) for the required
frontmatter and file format. Please include the source and edition details for
contributed texts, and ensure you have permission to share them.

Before submitting code or content changes, run `npm run build`, then commit and
push your branch:

```sh
npm run build
git add path/to/changed-files
git commit -m "Describe your contribution"
git push -u origin my-contribution
```

Open a pull request from your fork's branch to the `main` branch of the
[original repository](https://github.com/poonchavez/ordo-missae). Include
relevant context so the changes can be reviewed.

## Project structure

```text
src/
  components/       Shared interface components
  content/          Mass texts and collection frontmatter
  layouts/          Shared page layouts
  pages/            Homepage, information pages, and dynamic book routes
scripts/
  sync-readme.mjs   Generates README.md from this documentation
```

## Commands

```sh
npm run dev          # Start the local development server
npm run build        # Sync README, check Astro files, and build the site
npm run preview      # Preview the production build
npm run sync:readme  # Generate README.md from this page
```

The production files are written to `dist/`.

## README synchronization

This Documentation page is the source of truth for `README.md`. Edit
`src/pages/documentation.md`; `npm run build` and the deployment workflow
generate the README from its Markdown body. Changes made directly to
`README.md` are replaced by the canonical page content on the next sync.

## Docker

Build and run the site with Docker:

```sh
docker build -t ordo-missae .
docker run --rm -p 8080:80 ordo-missae
```

Open `http://localhost:8080` to view the containerized site.

## Cloudflare Pages deployment

The live site is published at <a href="https://ordo-missae.pages.dev/" target="_blank" rel="noopener noreferrer">https://ordo-missae.pages.dev/</a>.
Cloudflare Pages serves the static site generated in `dist/`. For a
Git-connected Cloudflare Pages project, use these build settings:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node.js version:** 22.23.4 or newer

Automatic deployments follow the production branch and build settings
configured in the Cloudflare Pages project.

## GitHub Pages workflow

This repository also includes a GitHub Actions workflow that builds and
deploys to GitHub Pages when changes are pushed to `main`. It can also be
started manually from the repository's Actions tab.

## License

This project is released under the MIT License. For more please see [`LICENSE`](./LICENSE).

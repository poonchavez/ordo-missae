# Ordo Missae

A digital catalog of the Order of Holy Mass, with separate English and Latin
Novus Ordo collections. Book texts are plain Markdown files under `src/content/`,
so they can be edited without MDX syntax. MDX remains available for richer
content when needed.

## Contributors

- Copilot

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

The site will be available at `http://localhost:8080`.
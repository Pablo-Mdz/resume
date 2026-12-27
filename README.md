# pablocigoy.com

Personal portfolio of Pablo Cigoy, built with Astro and Node 22.

## Develop

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Editing content

Edit project entries, work experience and education in `src/data/site.ts`. The first six projects appear by default. Each project needs a unique title and a screenshot imported from `src/assets/projects/`. The two featured covers are in `src/assets/covers.webp`. Other cards use the project screenshot. Edit the introduction in `src/components/About.astro`.

## Deploy

Netlify builds the master branch with the settings in `netlify.toml` and publishes `dist/`.

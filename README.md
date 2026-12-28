# Emre Can

[English and Turkish portfolio](https://emrecan15.github.io/) for Java backend projects and Windows software. Astro generates static HTML with TypeScript, Tailwind CSS, Lucide and locally bundled Inter.

## Development

Use Node.js 24. Run `npm ci` and `npm run dev`. Before pushing, run `npm run format`, `npm run check`, `npm test` and `npm run build`. Inspect the production output with `npm run preview`.

## Publishing

GitHub Actions publishes `dist/` to GitHub Pages on pushes to main, manual runs and daily at 04:21 UTC. Keep Settings → Pages → Source set to GitHub Actions. Desktop pages use GitHub’s public latest release at build time. When unavailable they link to Releases.

Edit `src/data.ts` for bilingual projects and verified certificates. Only set `repo` for public repositories. The first two projects have custom artwork in `src/Card.astro`. Each entry generates two routes and sitemap entries. For illustrated projects, add approved WebP images and a 1200 × 630 JPEG named `share-<slug>.jpg` under `public/`.

Technology icons use [Devicon](https://devicon.dev/) under the [MIT license](public/icons/LICENSE.txt).

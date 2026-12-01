# Tesh Labs

Source for the Tesh Labs website. Astro, TypeScript, plain CSS, static output for Cloudflare Pages.

## Commands

Requires Node 22.23.4 or newer (see `.node-version`).

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run check` | Type-check Astro and TypeScript files |
| `npm run todos` | List every TODO marker still to be written |

## Deploying to Cloudflare Pages

Connect the repository in the Cloudflare dashboard with:

- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable `NODE_VERSION` only if the build image ignores `.node-version`

`public/_headers` sets security headers and long-lived caching for hashed assets.

## Structure

See the pull request that introduced the site for a walkthrough, and `CONTRIBUTING.md` for working rules.

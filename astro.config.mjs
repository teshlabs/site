// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// Static output: Cloudflare Pages serves the contents of dist/ as plain files,
// so there is no adapter and no server runtime to maintain.
//
// `site` is deliberately unset until the production domain exists. Setting it
// later enables absolute canonical URLs and a sitemap; setting it to a guess
// now would bake a wrong URL into every page.
export default defineConfig({
  output: 'static',
  // Inline nothing automatically: keep stylesheets as cacheable files so they
  // are fetched once and reused across the four pages.
  build: {
    inlineStylesheets: 'never',
  },
  markdown: {
    // The copy is used exactly as written. Smart punctuation is on by default
    // and would silently turn the straight apostrophes and quotes in the
    // markdown files into curly ones, so one sentence would be spelled
    // differently in a .md file and in a page.
    processor: satteri({ features: { smartPunctuation: false } }),
  },
});

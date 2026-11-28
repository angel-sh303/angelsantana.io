// @ts-check
import { defineConfig } from 'astro/config';

// While the site lives at angel-sh303.github.io/angelsantana.io, the workflow
// sets BASE_PATH=/angelsantana.io. After the custom domain is connected,
// remove BASE_PATH from the workflow and the site serves from "/".
const base = process.env.BASE_PATH || '/';
const site = process.env.SITE_URL || 'https://angelsantana.io';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
});

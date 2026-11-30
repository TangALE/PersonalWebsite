// @ts-check
import { defineConfig } from 'astro/config';

// While the site lives at tangale.github.io/PersonalWebsite, it needs this base path.
// Once a custom domain is connected, set `site` to the domain and `base` to '/'.
export default defineConfig({
  site: 'https://tangale.github.io',
  base: '/PersonalWebsite',
  trailingSlash: 'ignore',
});

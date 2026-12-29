// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://gestugroup.com',
  trailingSlash: 'never',
  adapter: vercel(),
  integrations: [
    sitemap({ filter: (page) => !/\/(merci|mentions-legales|confidentialite)$/.test(page) }),
  ],
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_TO: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_FROM: envField.string({
        context: 'server',
        access: 'secret',
        default: 'Site Gëstu Group <site@gestugroup.com>',
      }),
    },
  },
});

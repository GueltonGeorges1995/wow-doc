import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://gueltongeorges1995.github.io',
  base: '/wow-doc',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'wow-doc',
      description: 'Guides en français pour WoW Forever.',
      locales: { root: { label: 'Français', lang: 'fr' } },
      // Accessible avec le lien, mais absent des moteurs de recherche.
      head: [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } }],
      customCss: [
        '@fontsource/cinzel/700.css',
        '@fontsource/source-sans-3/400.css',
        '@fontsource/source-sans-3/600.css',
        '@fontsource/source-sans-3/700.css',
        './src/styles/site.css',
      ],
      components: { PageTitle: './src/components/PageTitle.astro' },
      // Ajouter le groupe « Classes » avec son premier guide.
      sidebar: [{ label: 'Métiers', items: [{ autogenerate: { directory: 'metiers' } }] }],
    }),
  ],
});

import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kiels.dev',
  base: '/Ascent',
  integrations: [
    starlight({
      title: 'Ascent Kit',
      description: 'Set up Ascent, build towers, and manage a Roblox experience.',
      components: { SocialIcons: './src/components/Navigation.astro' },
      expressiveCode: {
        defaultProps: { overridesByLang: { luau: { wrap: true } } },
      },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      favicon: '/logo.svg',
      // The guide supplies its own 404.md, which Astro builds as 404.html.
      disable404Route: true,
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/Vexx3/Ascent' },
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/z7Q4drgpCt' },
      ],
      editLink: { baseUrl: 'https://github.com/Vexx3/Ascent/edit/main/' },
      customCss: ['./src/styles/docs.css'],
      sidebar: [
        {
          label: 'Get started',
          items: [
            'guide/getting-started',
            'guide/studio-structure',
            'guide/tower-setup-plugin',
            'guide/configuration',
            'guide/troubleshooting',
          ],
        },
        {
          label: 'Build towers',
          items: [
            'guide/tower-setup',
            'guide/markers-portals',
            'guide/winpads-endings',
            'guide/difficulties',
            'guide/client-objects',
            'guide/tower-rushes',
          ],
        },
        {
          label: 'Places and travel',
          collapsed: true,
          items: ['guide/ring-select', 'guide/worlds-personal-servers'],
        },
        {
          label: 'Gameplay',
          collapsed: true,
          items: [
            'guide/practice-all-jumps',
            'guide/saved-runs',
            'guide/modifiers',
            'guide/boost-items',
            'guide/settings',
          ],
        },
        {
          label: 'Rewards and progression',
          collapsed: true,
          items: [
            'guide/ticket-shop',
            'guide/cosmetics',
            'guide/game-passes',
            'guide/elo',
            'guide/badges',
            'guide/player-data',
          ],
        },
        {
          label: 'Community and staff',
          collapsed: true,
          items: ['guide/chat', 'guide/announcements-webhooks', 'guide/commands'],
        },
        {
          label: 'Scripting',
          collapsed: true,
          items: ['guide/hooks', 'guide/custom-settings', 'guide/extending-gameplay'],
        },
        {
          label: 'API reference',
          items: [
            'guide/api',
            { label: 'Server', collapsed: true, items: [{ autogenerate: { directory: 'reference/server' } }] },
            { label: 'Client', collapsed: true, items: [{ autogenerate: { directory: 'reference/client' } }] },
            { label: 'Shared', collapsed: true, items: [{ autogenerate: { directory: 'reference/shared' } }] },
            { label: 'Config types', collapsed: true, items: [{ autogenerate: { directory: 'reference/config' } }] },
          ],
        },
        {
          label: 'Maintenance',
          collapsed: true,
          items: ['guide/updating', 'guide/migrating', 'changelog'],
        },
        'showcase',
      ],
    }),
  ],
});

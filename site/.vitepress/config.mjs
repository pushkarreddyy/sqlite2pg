import { defineConfig } from 'vitepress';

export default defineConfig({
  lang: 'en-US',
  title: 'sqlite2pg',
  description: 'Zero-config SQLite to PostgreSQL & Supabase exporter, migrator, and dump converter.',
  base: '/sqlite2pg/',
  themeConfig: {
    search: {
      provider: 'local',
    },
    nav: [
      { text: 'Guide', link: '/guide' },
      { text: 'DDL Playground', link: '/playground' },
      { text: 'CLI & API', link: '/cli' },
      { text: 'GitHub', link: 'https://github.com/pushkarreddyy/sqlite2pg' },
    ],
    sidebar: [
      {
        text: 'Documentation',
        items: [
          { text: 'Quickstart & Comparison', link: '/guide' },
          { text: 'Interactive DDL Playground', link: '/playground' },
          { text: 'CLI Options & Type Mapping', link: '/cli' },
        ],
      },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/pushkarreddyy/sqlite2pg' }],
    footer: {
      message: 'MIT Licensed · Interactive DDL Preview mirrors src/type-mapper.ts',
      copyright: 'Maintained by @pushkarreddyy',
    },
  },
});

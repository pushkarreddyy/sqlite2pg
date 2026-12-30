import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'sqlite2pg',
  tagline: 'Zero-config SQLite to PostgreSQL & Supabase Migrator for Node.js 22.5+',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://pushkarreddyy.github.io',
  baseUrl: '/sqlite2pg/',

  organizationName: 'pushkarreddyy',
  projectName: 'sqlite2pg',
  trailingSlash: false,
  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'sqlite2pg',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Documentation',
        },
        { to: '/playground', label: 'DDL Playground', position: 'left' },
        { to: '/docs/cli-reference', label: 'CLI & Flags', position: 'left' },
        {
          href: 'https://github.com/pushkarreddyy/sqlite2pg',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Documentation',
          items: [
            { label: 'Quickstart & Comparison', to: '/docs/quickstart' },
            { label: 'CLI Reference', to: '/docs/cli-reference' },
            { label: 'Type Mapping Spec', to: '/docs/type-mapping' },
          ],
        },
        {
          title: 'Tools',
          items: [
            { label: 'Interactive DDL Playground', to: '/playground' },
            { label: 'Source on GitHub', href: 'https://github.com/pushkarreddyy/sqlite2pg' },
          ],
        },
      ],
      copyright: 'MIT Licensed · Client-side DDL engine mirrors src/type-mapper.ts · @pushkarreddyy',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.oneDark,
      additionalLanguages: ['bash', 'sql', 'typescript'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

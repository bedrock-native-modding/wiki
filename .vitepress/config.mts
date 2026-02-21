import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "wiki",
  title: "Bedrock Native Modding Wiki",
  description: "A knowledge hub for making native mods for Minecraft: Bedrock Edition",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' }
    ],
    sidebar: [
      {
        text: 'Beginner\'s Guide',
        collapsed: true,
        items: [
          { text: 'Introduction', link: '/beginners-guide/introduction' },
          { text: 'Development Setup', link: '/beginners-guide/development-setup' },
          { text: 'Getting Started', link: '/beginners-guide/getting-started' },
          { text: 'Your First Hook', link: '/beginners-guide/your-first-hook' }
        ]
      },
      {
        text: 'Tools',
        collapsed: true,
        items: [
          { text: 'Configuring your compiler', link: '/tools/configuring-your-compiler' },
          { text: 'Clang', link: '/tools/clang' },
          { text: 'Using ld to embed resources', link: '/tools/ld-for-embedding-resources' },
          { text: 'RenderDoc', link: '/tools/renderdoc' },
        ]
      },
      {
        text: 'Platforms',
        collapsed: true,
        items: [
          { text: 'GDK', link: '/platforms/gdk' },
          { text: 'UWP', link: '/platforms/uwp' }
        ]
      },
      {
          text: 'Reverse Engineering',
          collapsed: true,
          items: [
              { text: 'Introduction', link: '/reverse-engineering/introduction' },
              { text: 'Using IDA', link: '/reverse-engineering/using-ida' },
              { text: 'Microsoft STL', link: '/reverse-engineering/microsoft-stl' }
          ]
      },
      {
        text: 'Rendering',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/rendering/overview' },
          { text: 'Getting Started with DirectX', link: '/rendering/getting-started-with-directx' }
        ]
      },
      {
        text: 'Entities',
        collapsed: true,
        items: [
            { text: 'EnTT', link: '/entities/entt' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/bedrock-native-modding/wiki' },
      { icon: 'discord', link: 'https://discord.gg/eJXZbQkwnz' }
    ],
    search: {
      provider: 'local'
    },
    externalLinkIcon: true,
    lastUpdated: true,
  },
  base: '/wiki/'
})

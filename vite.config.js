
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import Sitemap from 'vite-plugin-sitemap'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import fs from 'node:fs'

// Read the routes file to extract paths for the sitemap.
const pagesCode = fs.readFileSync('./src/routes/Pages.jsx', 'utf-8')

// Extract static routes, excluding disabled, dynamic, and wildcard routes.
const dynamicRoutes = [...pagesCode.matchAll(/\{[^}]*path:\s*['"`]([^'"`]+)['"`][^}]*\}/g)]
  .filter((match) => !/sitemap:\s*false/.test(match[0]))
  .map((match) => match[1])
  .filter((path) => !path.includes(':') && path !== '*')

export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),

    // Generate a sitemap and configure which crawlers can access the site.
    Sitemap({
      hostname: 'https://replace-this.com',
      dynamicRoutes,
      generateRobotsTxt: true,
      robots: [
        {
          userAgent: [
            'Googlebot',
            'Bingbot',
            'DuckDuckBot',
            'Slurp',
            'Yandex',
            'Baiduspider',
            'Applebot',
          ],
          allow: '/',
        },
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
    }),
  ],
  resolve: {
    alias: {
      // Allow imports using @ as a shortcut for the src directory.
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    // Make the development server accessible on the local network.
    host: true
  }
})
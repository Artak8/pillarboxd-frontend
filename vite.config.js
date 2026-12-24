import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import Sitemap from 'vite-plugin-sitemap'
import { defineConfig } from 'vitest/config'
import { fileURLToPath, URL } from 'node:url'
import fs from 'node:fs'

// Read the routes file to extract paths for the sitemap.
const pagesCode = fs.readFileSync('./src/app/pages.jsx', 'utf-8')

// Extract static routes, excluding disabled, dynamic, and wildcard routes.
const dynamicRoutes = [...pagesCode.matchAll(/\{[^}]*path:\s*['"`]([^'"`]+)['"`][^}]*\}/g)]
  .filter((match) => !/sitemap:\s*false/.test(match[0]))
  .map((match) => match[1])
  .filter((path) => !path.includes(':') && path !== '*')

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),

    // Generate a sitemap and configure which crawlers can access the site.
    ...(command === 'build'
      ? [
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
        ]
      : []),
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
  },
  test: {
    globals: true,
    environment: 'jsdom', // Simulates a browser environment
    setupFiles: './src/test/setup.js',
    css: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.{js,jsx}'], // Files to measure coverage
      exclude: [
        'src/**/*.test.{js,jsx}', // Exclude test files
        'src/**/*.spec.{js,jsx}', // Exclude spec files
        'src/test/**', // Exclude test setup files
        'src/main.jsx', // Exclude entry point
      ],
      thresholds: { //Enforce 60% coverage
        lines: 60,
        functions: 60,
        branches: 60,
        statements: 60,
      }
    }
  }
}))
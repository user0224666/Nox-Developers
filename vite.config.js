import { defineConfig } from 'vite'

export default defineConfig({
  base: '/Nox-Developers/',   // required for GitHub Pages
  server: {
    allowedHosts: [
      'nox.tail190d19.ts.net',
      '.ts.net',
      'localhost',
    ],
    host: true,
  },
})

import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    // Allow Tailscale Funnel / Serve hostnames
    allowedHosts: [
      'nox.tail190d19.ts.net',
      '.ts.net',          // allow any *.ts.net hostname
      'localhost',
    ],
    host: true,           // listen on 0.0.0.0 so Funnel can reach it
  },
})

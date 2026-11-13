import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerender from '@prerenderer/rollup-plugin'
import PuppeteerRenderer from '@prerenderer/renderer-puppeteer'

// Prerender requires a running browser display environment. In CI or Windows environments
// where Chromium loopback navigation times out, prerender can be opted into via PRERENDER=true.
const enablePrerender = process.env.PRERENDER === 'true';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    ...(enablePrerender
      ? [
          prerender({
            routes: [
              '/',
              '/audit/what-we-built',
              '/audit/report',
              '/audit/threat-model',
              '/verification',
              '/about',
              '/license',
              '/learn/constitutional-ai',
              '/evidence/openclaw-governance',
              '/evidence/architectural-review',
              '/evidence/thesis-documents',
            ],
            renderer: new PuppeteerRenderer({
              renderAfterTime: 5000,
              headless: true,
            }),
            rendererOptions: {
              maxConcurrentRoutes: 1,
            },
          }),
        ]
      : []),
  ],
})


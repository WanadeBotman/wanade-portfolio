import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Starts the two fonts the first screen is set in downloading with the page, instead of after the CSS */
function preloadFonts(): Plugin {
  const wanted = [/newsreader-latin-opsz-normal-.*\.woff2$/, /geist-latin-wght-normal-.*\.woff2$/]
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml(_html, ctx) {
      const files = Object.keys(ctx.bundle ?? {}).filter((f) => wanted.some((w) => w.test(f)))
      return files.map((f) => ({
        tag: 'link',
        attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f}`, crossorigin: '' },
        injectTo: 'head' as const,
      }))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadFonts()],
})

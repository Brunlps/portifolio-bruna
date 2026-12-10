import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Só no `npm run dev`: tira a CSP do index.html. Em desenvolvimento o Vite injeta
// <style> e scripts inline (CSS, React Refresh), que a CSP de produção bloqueia.
// No build (`apply: 'serve'` não roda nele) a CSP continua intacta.
const semCspNoDev = () => ({
  name: 'sem-csp-no-dev',
  apply: 'serve',
  transformIndexHtml: (html) =>
    html.replace(
      /<meta\s+http-equiv="Content-Security-Policy"[\s\S]*?\/>\s*/i,
      '',
    ),
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss(),
    semCspNoDev(),
  ],
})

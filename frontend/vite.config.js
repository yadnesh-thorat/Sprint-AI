import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function resolveSiteUrl() {
  const raw =
    process.env.VITE_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    ''
  if (!raw) return ''
  const withProtocol =
    raw.startsWith('http://') || raw.startsWith('https://')
      ? raw
      : `https://${raw}`
  return withProtocol.replace(/\/+$/, '')
}

function ogAbsoluteUrlPlugin() {
  const siteUrl = resolveSiteUrl()
  return {
    name: 'og-absolute-url',
    transformIndexHtml(html) {
      if (!siteUrl) {
        return html
          .replace(/^\s*<meta property="og:url"[^>]*>\r?\n/m, '')
          .replace(/^\s*<meta property="og:image:secure_url"[^>]*>\r?\n/m, '')
          .replaceAll('%SITE_URL%', '')
      }
      return html.replaceAll('%SITE_URL%', siteUrl)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), ogAbsoluteUrlPlugin()],
  server: {
    port: 5173,
    open: true
  }
})

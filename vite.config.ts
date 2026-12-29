import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { SITE_URL, pages } from './src/Components/utils/meta.ts'
import type { PageMeta } from './src/Components/utils/meta.ts'

function withMeta(html: string, page: PageMeta): string {
  const url = (path: string) => SITE_URL + path
  const english = page.lang === 'en' ? page.path : page.alternate
  const spanish = page.lang === 'es' ? page.path : page.alternate
  const tags = [
    `<title>${page.title}</title>`,
    `<meta name="description" content="${page.description}" />`,
    `<link rel="canonical" href="${url(page.path)}" />`,
    `<link rel="alternate" hreflang="en" href="${url(english)}" />`,
    `<link rel="alternate" hreflang="es" href="${url(spanish)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${url(english)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${page.lang === 'es' ? 'es_ES' : 'en_US'}" />`,
    `<meta property="og:url" content="${url(page.path)}" />`,
    `<meta property="og:title" content="${page.title}" />`,
    `<meta property="og:description" content="${page.description}" />`,
    `<meta property="og:image" content="${url('/preview.png')}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]
  return html
    .replace('<html lang="en">', `<html lang="${page.lang}">`)
    .replace('<!-- meta -->', tags.join('\n    '))
}

/**
 * Un index.html por dirección, cada uno con su idioma y sus etiquetas: así
 * /es y /archive existen en el servidor y no dan 404 al abrirlas directamente.
 */
function staticPages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'static-pages',
    configResolved(config) {
      outDir = config.build.outDir
    },
    transformIndexHtml: {
      order: 'pre',
      // En desarrollo basta con las etiquetas de la portada
      handler: (html, context) =>
        context.server ? withMeta(html, pages[0]) : html,
    },
    async closeBundle() {
      const html = await readFile(`${outDir}/index.html`, 'utf8')
      for (const page of pages) {
        const folder = `${outDir}${page.path === '/' ? '' : page.path}`
        await mkdir(folder, { recursive: true })
        await writeFile(`${folder}/index.html`, withMeta(html, page))
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticPages()],
})

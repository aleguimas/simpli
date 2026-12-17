/**
 * Gera dist/edicao-de-video-com-ia/index.html no build: a página do curso já
 * com título, descrição, dados estruturados e conteúdo no HTML. Sem isso, o
 * servidor entrega o título da home e um corpo vazio para buscadores e prévias
 * de link. O React substitui esse conteúdo quando carrega.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')

const escapeAttr = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Falha o build se o index.html mudar e um trecho não for mais encontrado.
function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`Trecho não encontrado no index.html: ${pattern}`)
  return html.replace(pattern, () => value)
}

const setMeta = (html, attr, name, content) =>
  swap(
    html,
    new RegExp(`<meta\\s+${attr}="${name}"\\s+content="[^"]*"\\s*/?>`, 'i'),
    `<meta ${attr}="${name}" content="${escapeAttr(content)}" />`,
  )

// Até o React assumir, os botões de compra também levam a campanha ao checkout.
const CAMPAIGN_SCRIPT = `<script>(function(){var q=new URLSearchParams(location.search);document.querySelectorAll('#root a[href*="payment.ticto.app"]').forEach(function(a){var u=new URL(a.href);PARAMS.forEach(function(k){var v=q.get(k);if(v)u.searchParams.set(k,v)});a.href=u.toString()})})()</script>`

async function main() {
  const vite = await createServer({
    root: ROOT,
    configFile: false,
    appType: 'custom',
    logLevel: 'error',
    server: { middlewareMode: true, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true, include: [] },
    esbuild: { jsx: 'automatic' },
    resolve: { alias: { '@': join(ROOT, 'src') } },
  })

  try {
    const { default: MobileSalesPage } = await vite.ssrLoadModule('/src/components/edicao-video/MobileSalesPage.tsx')
    const { getTrackedCheckoutUrl, CAMPAIGN_PARAMS } = await vite.ssrLoadModule('/src/components/edicao-video/checkout.ts')
    const { courseSeo, courseStructuredData, PAGE_PATH, PAGE_URL } = await vite.ssrLoadModule('/src/data/edicaoVideoIASeo.ts')

    const content = renderToStaticMarkup(
      createElement(MobileSalesPage, { checkoutUrl: getTrackedCheckoutUrl() }),
    )
      // O player só entra com o React, para não carregar o YouTube duas vezes.
      .replace(/<iframe[\s\S]*?<\/iframe>/g, '')

    const title = `${courseSeo.title} | Simplí`
    let html = readFileSync(join(DIST, 'index.html'), 'utf8')
    html = swap(html, /<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(title)}</title>`)
    html = setMeta(html, 'name', 'title', title)
    html = setMeta(html, 'name', 'description', courseSeo.description)
    html = setMeta(html, 'name', 'keywords', courseSeo.keywords)
    html = setMeta(html, 'property', 'og:title', courseSeo.ogTitle)
    html = setMeta(html, 'property', 'og:description', courseSeo.ogDescription)
    html = setMeta(html, 'property', 'og:image', courseSeo.ogImage)
    html = setMeta(html, 'name', 'twitter:title', courseSeo.ogTitle)
    html = setMeta(html, 'name', 'twitter:description', courseSeo.ogDescription)
    html = setMeta(html, 'name', 'twitter:image', courseSeo.ogImage)

    const head = [
      `<link rel="canonical" href="${PAGE_URL}" />`,
      `<meta property="og:url" content="${PAGE_URL}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      // No computador a versão completa é montada pelo React.
      '<style>@media (min-width:768px){#conteudo-inicial{visibility:hidden}}</style>',
      ...courseStructuredData.map(
        (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
      ),
    ].join('\n    ')
    html = swap(html, /<\/head>/i, `${head}\n  </head>`)
    html = swap(
      html,
      /<div id="root"><\/div>/,
      `<div id="root"><div id="conteudo-inicial" class="academy ev-page min-h-screen">${content}</div></div>\n    ${CAMPAIGN_SCRIPT.replace('PARAMS', JSON.stringify(CAMPAIGN_PARAMS))}`,
    )

    const outDir = join(DIST, PAGE_PATH)
    mkdirSync(outDir, { recursive: true })
    writeFileSync(join(outDir, 'index.html'), html, 'utf8')
    console.log(`[prerender-curso] Written ${PAGE_PATH}/index.html (${Math.round(html.length / 1024)} KB)`)
  } finally {
    await vite.close()
  }
}

main().catch((e) => {
  console.error('[prerender-curso] Error:', e)
  process.exit(1)
})

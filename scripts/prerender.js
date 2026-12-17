/**
 * Gera no build o HTML das páginas do site que não passam pela api/seo, já com
 * título, descrição, canonical, dados estruturados e o conteúdo. Sem isso, o
 * servidor entrega o título da home e um corpo vazio para buscadores e prévias
 * de link. O React substitui esse conteúdo quando carrega.
 *
 * Também gera o dist/_app.html (modelo limpo para a api/seo) e o dist/404.html, que a Vercel entrega com status 404 para
 * endereços que não existem.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { createElement as h, Fragment } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server.js'
import { createServer } from 'vite'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')

const escapeAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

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

function applySeo(template, seo, { content = '', extraHead = [], extraBody = '' } = {}) {
  let html = swap(template, /<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(seo.title)}</title>`)
  html = setMeta(html, 'name', 'title', seo.title)
  html = setMeta(html, 'name', 'description', seo.description)
  html = setMeta(html, 'name', 'keywords', seo.keywords)
  html = setMeta(html, 'name', 'robots', `${seo.noindex ? 'noindex' : 'index'}, ${seo.nofollow ? 'nofollow' : 'follow'}`)
  html = setMeta(html, 'property', 'og:type', seo.ogType)
  html = setMeta(html, 'property', 'og:title', seo.ogTitle)
  html = setMeta(html, 'property', 'og:description', seo.ogDescription)
  html = setMeta(html, 'property', 'og:image', seo.ogImage)
  html = setMeta(html, 'name', 'twitter:title', seo.ogTitle)
  html = setMeta(html, 'name', 'twitter:description', seo.ogDescription)
  html = setMeta(html, 'name', 'twitter:image', seo.ogImage)

  const data = seo.structuredData ? [].concat(seo.structuredData) : []
  const head = [
    ...(seo.noindex ? [] : [
      `<link rel="canonical" href="${escapeAttr(seo.canonical)}" />`,
      `<meta property="og:url" content="${escapeAttr(seo.canonical)}" />`,
    ]),
    ...extraHead,
    ...data.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`),
  ]
  if (head.length) html = swap(html, /<\/head>/i, `${head.join('\n    ')}\n  </head>`)
  if (content || extraBody) {
    html = swap(
      html,
      /<div id="root"><\/div>/,
      `<div id="root">${content}</div>${extraBody ? `\n    ${extraBody}` : ''}`,
    )
  }
  return html
}

function write(path, html) {
  const file = path === '/404' ? join(DIST, '404.html') : join(DIST, path, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html, 'utf8')
  console.log(`[prerender] ${path} → ${file.replace(DIST, 'dist')} (${Math.round(html.length / 1024)} KB)`)
}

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
    const load = (file) => vite.ssrLoadModule(file)
    const { SEO, prerenderedSEO } = await load('/src/components/SEO.tsx')
    // Importação nativa: é a mesma cópia que as páginas recebem no build.
    const { QueryClient, QueryClientProvider } = await import('@tanstack/react-query')
    const { TooltipProvider } = await load('/src/components/ui/tooltip.tsx')
    const template = readFileSync(join(DIST, 'index.html'), 'utf8')
    // Cópia limpa do index.html: a api/seo monta o blog e as páginas de serviço
    // a partir dela, e o /studio também a usa. O dist/index.html passa a ter
    // o conteúdo da home.
    writeFileSync(join(DIST, '_app.html'), template, 'utf8')

    const render = (path, element) => {
      prerenderedSEO.current = null
      const markup = renderToStaticMarkup(
        h(QueryClientProvider, { client: new QueryClient() },
          h(TooltipProvider, null, h(StaticRouter, { location: path }, element))),
      )
      if (!prerenderedSEO.current) throw new Error(`${path}: a página não usa o componente SEO`)
      return { markup, seo: prerenderedSEO.current }
    }

    // Páginas com o mesmo conteúdo no celular e no computador.
    const pages = [
      ['/', 'Index'],
      ['/ai-academy', 'AIAcademy'],
      ['/cases', 'Cases'],
      ['/solucoes/simpli-crm/material-de-construcao', 'CrmMaterialConstrucao'],
    ]
    for (const [path, file] of pages) {
      const { default: Page } = await load(`/src/pages/${file}.tsx`)
      const { markup, seo } = render(path, h(Page))
      write(path, applySeo(template, seo, { content: `<div id="conteudo-inicial">${markup}</div>` }))
    }

    // Página do curso: no build sai a versão de celular, que é por onde chega o
    // tráfego dos anúncios; no computador ela fica oculta até o React montar a
    // versão completa.
    {
      const { default: MobileSalesPage } = await load('/src/components/edicao-video/MobileSalesPage.tsx')
      const { getTrackedCheckoutUrl, CAMPAIGN_PARAMS } = await load('/src/components/edicao-video/checkout.ts')
      const { courseSeo, courseStructuredData, PAGE_PATH } = await load('/src/data/edicaoVideoIASeo.ts')
      const { markup, seo } = render(
        PAGE_PATH,
        h(Fragment, null,
          h(SEO, { ...courseSeo, canonical: PAGE_PATH, structuredData: courseStructuredData }),
          h(MobileSalesPage, { checkoutUrl: getTrackedCheckoutUrl() })),
      )
      // O player só entra com o React, para não carregar o YouTube duas vezes.
      const content = markup.replace(/<iframe[\s\S]*?<\/iframe>/g, '')
      // Até o React assumir, os botões de compra também levam a campanha ao checkout.
      const campaignScript = `<script>(function(){var q=new URLSearchParams(location.search);document.querySelectorAll('#root a[href*="payment.ticto.app"]').forEach(function(a){var u=new URL(a.href);${JSON.stringify(CAMPAIGN_PARAMS)}.forEach(function(k){var v=q.get(k);if(v)u.searchParams.set(k,v)});a.href=u.toString()})})()</script>`
      write(PAGE_PATH, applySeo(template, seo, {
        content: `<div id="conteudo-inicial" class="academy ev-page min-h-screen">${content}</div>`,
        extraHead: [
          '<meta property="og:image:width" content="1200" />',
          '<meta property="og:image:height" content="630" />',
          '<style>@media (min-width:768px){#conteudo-inicial{visibility:hidden}}</style>',
        ],
        extraBody: campaignScript,
      }))
    }

    // 404: só as tags (noindex); o React monta a página de "não encontrada".
    {
      const { default: NotFound } = await load('/src/pages/NotFound.tsx')
      const { seo } = render('/404', h(NotFound))
      write('/404', applySeo(template, seo))
    }
  } finally {
    await vite.close()
  }
}

main().catch((e) => {
  console.error('[prerender] Error:', e)
  process.exit(1)
})

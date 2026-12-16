// Give every sitemap route its own HTML file, so crawlers and link previews
// see that page's canonical URL before any JavaScript runs.
// ponytail: only canonical/og:url differ per page; titles still come from JS.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const site = 'https://utkarshsoftsolutions.vercel.app'
const html = readFileSync('dist/index.html', 'utf8')
const tags = (url) => [`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`]
const [canonical, ogUrl] = tags(`${site}/`)
if (!html.includes(canonical) || !html.includes(ogUrl)) throw new Error('route-html: canonical or og:url tag missing from dist/index.html')

const paths = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/utkarshsoftsolutions\.vercel\.app(\/[^<]+)<\/loc>/g)].map(m => m[1])
for (const path of paths) {
  const [c, o] = tags(site + path)
  mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(`dist${path}/index.html`, html.replace(canonical, c).replace(ogUrl, o))
}
console.log(`route-html: wrote ${paths.length} pages`)

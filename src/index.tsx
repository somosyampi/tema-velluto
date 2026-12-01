import type { Model } from '@yampi/storefront-core/model'
import { renderToReadableStream } from 'react-dom/server'
import fonts from '../styles/fonts.css'
import theme from '../styles/theme.css'
import { Page, PageSections } from './page'

const css = fonts + theme

const FONT_FILES: [string, string][] = [
  ['Montserrat', 'montserrat-v31-latin.woff2'],
  ['Cormorant', 'cormorant-garamond-v21-latin.woff2'],
  ['Playfair', 'playfair-display-v40-latin.woff2'],
]

// O texto corrido aparece em toda página: a fonte dele é a que vale pedir antes de o CSS chegar.
function preload(font: unknown) {
  const file = FONT_FILES.find(([family]) => String(font ?? FONT_FILES[0][0]).includes(family))?.[1]
  return file ? { link: `</_yampi/tema/fonts/${file}>; rel=preload; as=font; type="font/woff2"; crossorigin` } : undefined
}

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url)
    if (pathname === '/assets/theme.css') return new Response(css, { headers: { 'content-type': 'text/css; charset=utf-8' } })
    if ((pathname !== '/render' && pathname !== '/render-section') || request.method !== 'POST') return new Response(null, { status: 404 })

    const model = await request.json<Model>()
    if (pathname === '/render-section') return new Response(await renderToReadableStream(<PageSections model={model} />), { headers: { 'content-type': 'text/html; charset=utf-8' } })
    const stream = await renderToReadableStream(<Page model={model} />)
    return new Response(stream, { headers: { 'content-type': 'text/html; charset=utf-8', ...preload(model.settings.font_body) } })
  },
} satisfies ExportedHandler

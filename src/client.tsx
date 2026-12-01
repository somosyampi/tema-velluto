import { AddKit, CartButton, CartProvider } from '@yampi/store-components/cart'
import { Combos } from '@yampi/store-components/combos'
import { CookieNotice } from '@yampi/store-components/cookie-notice'
import { ProductView } from '@yampi/store-components/product-view'
import { QuickBuy } from '@yampi/store-components/quick-buy'
import { SearchBox } from '@yampi/store-components/search'
import { Video } from '@yampi/store-components/video'
import type { ComponentType, ReactNode } from 'react'
import { createPortal, flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'

const ISLANDS: Record<string, ComponentType<never>> = { AddKit, CartButton, Combos, CookieNotice, ProductView, QuickBuy, SearchBox, Video }

// ponytail: as ilhas são desenhadas de novo no navegador, não hidratadas: um portal por ilha, todas sob o mesmo
// CartProvider, para dividirem a sacola. Hidratar sem trocar o HTML pede o formato do React Server Components.
const marker = document.querySelector<HTMLScriptElement>('script[data-provider]')
if (marker) {
  const props = JSON.parse(marker.textContent!)
  marker.previousElementSibling?.remove()
  const container = document.createElement('yampi-root')
  marker.replaceWith(container)
  const root = createRoot(container)
  const portals: ReactNode[] = []

  const pending = () =>
    [...document.querySelectorAll<HTMLElement>('yampi-island:not([data-on])')].filter((island) => !island.parentElement?.closest('yampi-island:not([data-on])'))
  for (let islands = pending(); islands.length; islands = pending()) {
    for (const island of islands) {
      const html = island.querySelector('yampi-slot')?.innerHTML
      island.dataset.on = ''
      island.replaceChildren()
      const Component = ISLANDS[island.dataset.c!] as ComponentType<{ children?: ReactNode }>
      const own = JSON.parse(island.dataset.p!)
      const element =
        html === undefined ? (
          <Component {...own} />
        ) : (
          <Component {...own}>
            {/* @ts-expect-error */}
            <yampi-slot dangerouslySetInnerHTML={{ __html: html }} />
          </Component>
        )
      portals.push(createPortal(element, island, String(portals.length)))
    }
    // Na mesma tarefa, senão o navegador pinta as ilhas vazias antes do React.
    flushSync(() => root.render(<CartProvider {...props}>{[...portals]}</CartProvider>))
  }
}

// O vídeo do banner só começa depois do load, para não disputar a rede com a foto que ele cobre.
function playVideos() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator as { connection?: { saveData?: boolean } }).connection?.saveData
  if (calm) return
  for (const video of document.querySelectorAll<HTMLVideoElement>('video[data-src]')) {
    const toggle = video.closest('.hero')?.querySelector<HTMLButtonElement>('.hero-pause')
    video.addEventListener('playing', () => (video.dataset.playing = ''), { once: true })
    video.src = video.dataset.src!
    video.play().then(() => toggle?.removeAttribute('hidden'), () => {})
    toggle?.addEventListener('click', () => {
      const pause = !video.paused
      if (pause) video.pause()
      else video.play().catch(() => {})
      toggle.setAttribute('aria-pressed', String(pause))
    })
  }
}
if (document.readyState === 'complete') playVideos()
else addEventListener('load', playVideos, { once: true })

// O popover não leva o foco para dentro dele: o campo da busca o recebe ao abrir.
document.getElementById('busca')?.addEventListener('toggle', (event) => {
  if ((event as ToggleEvent).newState === 'open') (event.currentTarget as HTMLElement).querySelector('input')?.focus()
})

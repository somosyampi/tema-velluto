import type { Banner } from '@useyampi/store-components/lib/home'
import { fill } from '@useyampi/store-components/lib/labels'
import { useId, type CSSProperties } from 'react'
import { Action, Art, Title, cta, type Props } from '../../src/shared'

const LABELS = { region: 'Destaques', slide: 'Ir para o banner {index} de {total}', pause: 'Pausar o vídeo' }

export default function Hero({ settings, store }: Props) {
  const id = useId()
  const banners: Banner[] = settings.banners
  const video: string | null = banners.length ? settings.video : null
  const primary = cta(settings)
  const secondary = cta(settings, 'cta2')
  const written = Boolean(settings.eyebrow || settings.title || settings.text || primary || secondary)
  const slides = banners.map((banner, index) => (
    <Art key={banner.id} banner={banner} storeUrl={store.base_url} sizes={settings.layout === 'split' ? '(min-width: 900px) 46vw, 100vw' : '100vw'} priority={index === 0} className="hero-art" link={!written} />
  ))

  return (
    <section
      className="hero"
      data-layout={settings.layout}
      data-height={settings.height}
      data-tone={settings.tone}
      data-h={settings.horizontal}
      data-v={settings.vertical}
      data-plain={slides.length || video ? undefined : ''}
      style={{ '--overlay': written ? (settings.overlay ?? 25) / 100 : 0, '--slides': banners.length } as CSSProperties}
    >
      <div className="hero-media">
        {slides.length > 1 ? (
          // ponytail: sem troca automática, que pede JavaScript; cada marcador é um link para a arte dele.
          <div className="hero-slides" role="region" aria-label={LABELS.region} tabIndex={0}>
            {slides.map((slide, index) => (
              <div key={index} id={`${id}-${index}`}>
                {slide}
              </div>
            ))}
          </div>
        ) : (
          slides[0]
        )}
        {/* ponytail: o vídeo vem do endereço https que o lojista colar; quando a plataforma aplicar a CSP pelos hosts do
        theme.json, ele vai precisar morar num host declarado em media, ou num upload de vídeo da própria Yampi. */}
        {video && <video className="hero-video" muted loop playsInline preload="none" data-src={video} aria-hidden="true" />}
      </div>

      {written && (
        <div className="hero-content">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          <Title text={settings.title} />
          {settings.text && <p className="lede">{settings.text}</p>}
          {(primary || secondary) && (
            <div className="actions">
              <Action action={primary} storeUrl={store.base_url} />
              <Action action={secondary} storeUrl={store.base_url} ghost />
            </div>
          )}
        </div>
      )}

      {slides.length > 1 && (
        <nav className="hero-dots" aria-label={LABELS.region}>
          {banners.map((banner, index) => (
            <a key={banner.id} href={`#${id}-${index}`} aria-label={fill(LABELS.slide, { index: index + 1, total: banners.length })} />
          ))}
        </nav>
      )}
      {video && <button className="hero-pause" hidden aria-pressed="false" aria-label={LABELS.pause} />}
    </section>
  )
}

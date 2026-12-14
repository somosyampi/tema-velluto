import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Art, Block, Head, exampleBanner, examples, type Props } from '../../src/shared'

export default function Carousel({ settings, store, preview }: Props) {
  const banners: Banner[] = examples(settings.banners, preview, exampleBanner, 4)
  if (!banners.length) return null
  const perView = settings.per_view ?? 3

  return (
    <Block settings={settings} className="carousel" data-shape={settings.shape || undefined} style={{ '--per-view': perView, '--ratio': settings.ratio } as CSSProperties}>
      <Head settings={settings} />
      <ul className="rail" aria-label={settings.title ? undefined : 'Imagens'}>
        {banners.map((banner) => (
          <li key={banner.id}>
            <figure>
              <Art
                banner={banner}
                storeUrl={store.base_url}
                sizes={`(min-width: 900px) ${Math.round(100 / perView)}vw, 78vw`}
                className="frame"
                alt={settings.captions ? '' : banner.name}
              />
              {settings.captions && banner.name && <figcaption>{banner.name}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
    </Block>
  )
}

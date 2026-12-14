import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, Block, exampleBanner, examples, type Props } from '../../src/shared'

export default function Banners({ settings, store, preview }: Props) {
  const banners: Banner[] = examples(settings.banners, preview, exampleBanner, 2)
  if (!banners.length) return null
  const mosaic = settings.layout === 'mosaic' && banners.length === 3

  return (
    <Block settings={settings} className="banners" data-count={banners.length} data-mosaic={mosaic || undefined} data-flip={settings.flip || undefined} data-shape={settings.shape || undefined}>
      {banners.map((banner, index) => (
        <figure key={banner.id} className="banner">
          <Art
            banner={banner}
            storeUrl={store.base_url}
            sizes={mosaic && index === 0 ? '(min-width: 700px) 60vw, 100vw' : '(min-width: 700px) 50vw, 100vw'}
            className="frame"
            alt={settings.captions ? '' : banner.name}
          />
          {settings.captions && banner.name && <figcaption>{banner.name}</figcaption>}
        </figure>
      ))}
    </Block>
  )
}

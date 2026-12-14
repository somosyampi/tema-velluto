import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import type { CSSProperties } from 'react'
import { Block, Frame, Head, Hint, exampleBanner, productHref, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

function Thumb({ product }: { product: CardProduct }) {
  const photo = product.images.data[0]
  return <span className="look-thumb">{photo && <Image src={photo.url} alt="" fill sizes="72px" />}</span>
}

export default function ShopLook({ id, settings, preview }: Props) {
  const banner = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)
  if (!banner) return null
  const spots = (settings.items as Settings[]).flatMap((item) => (item.product ? [{ product: item.product as CardProduct, x: item.x ?? 50, y: item.y ?? 50 }] : []))
  const spot = (index: number) => `${id}-ponto-${index + 1}`

  return (
    <Block settings={settings} className="look" data-side={settings.side} data-shape={settings.shape || undefined}>
      <div className="look-media">
        <Frame banner={banner} alt={banner.name} sizes="(min-width: 900px) 50vw, 100vw" />
        {spots.map(({ product, x, y }, index) => (
          <button
            key={index}
            className="look-spot"
            popoverTarget={spot(index)}
            aria-label={`${index + 1}. ${product.name}`}
            style={{ left: `${x}%`, top: `${y}%`, anchorName: `--${spot(index)}` } as CSSProperties}
          >
            <span aria-hidden="true">{index + 1}</span>
          </button>
        ))}
        {spots.map(({ product }, index) => (
          <div key={index} id={spot(index)} popover="auto" className="look-card" style={{ positionAnchor: `--${spot(index)}` } as CSSProperties}>
            <a href={productHref(product.slug)}>
              <Thumb product={product} />
              <span className="look-name">{product.name}</span>
            </a>
            <Price prices={product.prices.data} />
          </div>
        ))}
      </div>

      <div className="look-body">
        <Head settings={settings} />
        {spots.length > 0 ? (
          <ol className="look-list">
            {spots.map(({ product }, index) => (
              <li key={index}>
                <span className="look-index" aria-hidden="true">
                  {index + 1}
                </span>
                <a href={productHref(product.slug)}>
                  <Thumb product={product} />
                  <span className="look-name">{product.name}</span>
                </a>
                <Price prices={product.prices.data} />
              </li>
            ))}
          </ol>
        ) : (
          preview && <Hint>Escolha os produtos e a posição de cada ponto na foto.</Hint>
        )}
      </div>
    </Block>
  )
}

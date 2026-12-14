import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import type { CSSProperties } from 'react'
import { Block, Head, Hint, productHref, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import { hex, toneColor, type Tone } from '../../src/tones'

export default function Shades({ id, settings, model, preview }: Props) {
  const own = (model.settings.tones ?? []) as Tone[]
  const shades = (settings.items as Settings[]).flatMap((item) => {
    const product = item.product as CardProduct | null
    if (!product) return []
    const name: string = item.name || product.name
    return [{ product, name, color: hex(item.color) ?? toneColor(name, own) ?? toneColor(product.name, own) }]
  })

  if (!shades.length)
    return (
      preview && (
        <Block settings={settings} className="shades">
          <Head settings={settings} />
          <Hint>Escolha os produtos e a cor de cada tom.</Hint>
        </Block>
      )
    )

  return (
    <Block settings={settings} className="shades" data-side={settings.side}>
      <div className="shades-stage">
        {shades.map(({ product, color }, index) => (
          <div key={index} className="shade-panel" style={{ '--tone': color ?? undefined } as CSSProperties}>
            {product.images.data[0] && <Image src={product.images.data[0].url} alt="" fill sizes="(min-width: 900px) 44vw, 90vw" />}
          </div>
        ))}
      </div>

      <div className="shades-body">
        <Head settings={settings} />
        <fieldset className="shade-picker">
          <legend className="sr-only">Tons</legend>
          {shades.map(({ name, color }, index) => (
            <label key={index} className="shade-dot" style={{ '--tone': color ?? undefined } as CSSProperties} title={name}>
              <input type="radio" name={`${id}-tom`} defaultChecked={index === 0} className="sr-only" />
              <span className="sr-only">{name}</span>
            </label>
          ))}
        </fieldset>
        <div className="shade-details">
          {shades.map(({ product, name }, index) => (
            <div key={index} className="shade-detail">
              <p className="shade-name">{name}</p>
              {name !== product.name && <p className="shade-product">{product.name}</p>}
              <Price prices={product.prices.data} />
              <a className="button" href={productHref(product.slug)}>
                Ver este tom
              </a>
            </div>
          ))}
        </div>
      </div>
    </Block>
  )
}

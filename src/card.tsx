import { Flags } from '@useyampi/store-components/flags'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Values } from '@useyampi/storefront-core/theme'
import type { CSSProperties } from 'react'
import { EXAMPLE_IMAGE, productHref } from './shared'
import Image from './shims/image'

export const CARD_LABELS = { add: 'Adicionar {name} à sacola' }

export type CardOptions = { quickBuy: boolean; hover: boolean; installments: boolean; tones: string | null }

export const cardOptions = (settings: Values): CardOptions => ({
  quickBuy: settings.quick_buy !== false,
  hover: settings.card_hover !== false,
  installments: settings.card_installments !== false,
  tones: (settings.card_tones as string | null) || null,
})

export const cardSizes = (columns = 4, mobile = 2) => `(min-width: 1100px) ${Math.round(1360 / columns)}px, (min-width: 700px) ${Math.round(100 / Math.min(columns, 3))}vw, ${Math.round(100 / mobile)}vw`

type CardProps = { product: CardProduct; options: CardOptions; sizes: string; eager?: boolean; priority?: boolean }

export function Card({ product, options, sizes, eager = false, priority = false }: CardProps) {
  const prices = product.prices.data
  const [photo, alternate] = product.images.data
  const quick = options.quickBuy ? quickBuySku(product) : null
  const sale = prices.has_promotion && prices.percent_discount >= 1
  const flags = product.flags?.data ?? []
  const terms = options.installments ? prices.installments?.data?.text : undefined

  return (
    <li className="card">
      <a href={productHref(product.slug)} className="card-link">
        <span className="card-media">
          {photo && <Image className="card-photo" src={photo.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />}
          {options.hover && alternate && <Image className="card-alternate" src={alternate.url} alt="" fill sizes={sizes} loading="lazy" />}
          {(sale || flags.length > 0) && (
            <span className="card-badges">
              {sale && <span className="card-sale">−{Math.round(prices.percent_discount)}%</span>}
              <Flags flags={flags} />
            </span>
          )}
        </span>
        <span className="card-name">{product.name}</span>
      </a>
      <div className="card-info">
        {product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} /> : null}
        <Price prices={prices} />
        {terms && <p className="card-terms">{terms}</p>}
        {options.tones && product.has_variations && <p className="card-tones">{options.tones}</p>}
      </div>
      {quick && <QuickBuy skuId={quick} name={product.name} labels={CARD_LABELS} />}
    </li>
  )
}

export function ExampleGrid({ count = 4, columns = 4 }: { count?: number; columns?: number }) {
  return (
    <ul className="grid" style={{ '--columns': columns, '--columns-tablet': Math.min(columns, 3) } as CSSProperties}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card">
          <span className="card-media">
            <img className="card-photo" src={EXAMPLE_IMAGE} alt="" />
          </span>
          <span className="card-name">Nome do produto</span>
        </li>
      ))}
    </ul>
  )
}

type GridProps ={ products: CardProduct[]; options: CardOptions; columns?: number; mobile?: number; eager?: number; layout?: string }

export function Grid({ products, options, columns = 4, mobile = 2, eager = 0, layout }: GridProps) {
  const sizes = layout === 'list' ? '120px' : cardSizes(columns, mobile)

  return (
    <ul className="grid" data-layout={layout} style={{ '--columns': columns, '--columns-tablet': Math.min(columns, 3), '--columns-mobile': mobile } as CSSProperties}>
      {products.map((product, index) => (
        // O maior elemento da tela (LCP) costuma ser uma das duas primeiras fotos da vitrine.
        <Card key={product.id} product={product} options={options} sizes={sizes} eager={index < eager} priority={index < Math.min(eager, 2)} />
      ))}
    </ul>
  )
}

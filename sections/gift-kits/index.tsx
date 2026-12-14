import type { CardProduct } from '@useyampi/store-components/lib/types'
import { ExampleGrid, Grid, cardOptions } from '../../src/card'
import { Action, Block, Frame, Head, cta, exampleBanner, type Props } from '../../src/shared'

export default function GiftKits({ settings, store, model, preview }: Props) {
  const products = settings.products as CardProduct[]
  if (!products.length && !preview) return null
  const banner = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)

  return (
    <Block settings={settings} className="gifts" data-side={settings.side} data-media={banner ? '' : undefined}>
      {banner && (
        <div className="gifts-media">
          <Frame banner={banner} alt={banner.name} sizes="(min-width: 900px) 40vw, 100vw" />
          {settings.tag && (
            <span className="gift-tag" aria-hidden="true">
              {settings.tag}
            </span>
          )}
        </div>
      )}
      <div className="gifts-body">
        <Head settings={settings} />
        {products.length > 0 ? <Grid products={products} options={cardOptions(model.settings)} columns={1} mobile={1} layout="list" /> : <ExampleGrid count={2} columns={1} />}
        <Action action={cta(settings)} storeUrl={store.base_url} />
      </div>
    </Block>
  )
}

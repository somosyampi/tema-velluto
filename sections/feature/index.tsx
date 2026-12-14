import type { CardProduct } from '@useyampi/store-components/lib/types'
import { ExampleGrid, Grid, cardOptions } from '../../src/card'
import { Action, Block, Frame, Head, cta, exampleBanner, type Props } from '../../src/shared'

export default function Feature({ settings, store, model, preview }: Props) {
  const banner = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)
  const products = settings.products as CardProduct[]
  if (!banner && !products.length && !preview) return null

  return (
    <Block settings={settings} className="feature" data-flip={settings.flip || undefined} data-shape={settings.shape || undefined}>
      {banner && (
        <div className="feature-media">
          <Frame banner={banner} alt={banner.name} sizes="(min-width: 900px) 45vw, 100vw" />
        </div>
      )}
      <div className="feature-body">
        <Head settings={settings} />
        {products.length > 0 ? (
          <Grid products={products} options={cardOptions(model.settings)} columns={banner ? 2 : 4} />
        ) : (
          preview && <ExampleGrid count={2} columns={2} />
        )}
        <Action action={cta(settings)} storeUrl={store.base_url} ghost />
      </div>
    </Block>
  )
}

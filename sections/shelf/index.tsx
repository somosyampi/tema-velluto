import type { CollectionValue } from '@useyampi/storefront-core/model'
import { ExampleGrid, Grid, cardOptions } from '../../src/card'
import { Block, Head, Hint, type Props } from '../../src/shared'

export default function Shelf({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const columns = settings.columns ?? 4

  if (!collection?.products.length)
    return (
      preview && (
        <Block settings={settings} className="shelf">
          <Head settings={{ ...settings, title: settings.title || 'Vitrine de produtos' }} />
          <ExampleGrid columns={columns} count={columns} />
          <Hint>Escolha uma coleção para mostrar os produtos dela.</Hint>
        </Block>
      )
    )

  return (
    <Block settings={settings} className="shelf" data-layout={settings.layout}>
      <Head settings={{ ...settings, title: settings.title || collection.name }} link={settings.link_label ? { label: settings.link_label, href: `/${collection.slug}/l` } : null} />
      <Grid products={collection.products} options={cardOptions(model.settings)} columns={columns} layout={settings.layout} />
    </Block>
  )
}

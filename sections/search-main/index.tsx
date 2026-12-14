import { Popular } from '@useyampi/store-components/popular'
import { ListingContent } from '../../src/listing'
import type { Props } from '../../src/shared'

export default function SearchMain({ settings, model }: Props) {
  const term = model.page === 'listing' ? (model.listing.extra?.q ?? '') : ''
  const fill = (text: string | null) => (text ?? '').replaceAll('{busca}', () => term)
  const terms = model.page === 'search-empty' ? model.popular : model.page === 'listing' ? model.listing.popular : undefined
  const popular = settings.show_popular && <Popular title={settings.popular_title} terms={terms ?? []} />

  if (model.page === 'search-empty')
    return (
      <div className="page listing">
        <header className="listing-head">
          <h1>Busca</h1>
          <p className="listing-count">{settings.short_text}</p>
        </header>
        {popular}
      </div>
    )

  return (
    model.page === 'listing' && (
      <ListingContent model={model} listing={{ ...model.listing, title: fill(settings.title) || model.listing.title }} settings={settings} empty={fill(settings.empty_text)} after={popular} />
    )
  )
}

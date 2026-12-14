import { Crumbs } from '@useyampi/store-components/crumbs'
import { FILTERS_ID, Filters } from '@useyampi/store-components/filters'
import { prose } from '@useyampi/store-components/lib/format'
import { plural } from '@useyampi/store-components/lib/labels'
import { SORTS, listingHref, type ListingState, type Sort } from '@useyampi/store-components/lib/routes'
import type { Category } from '@useyampi/store-components/lib/types'
import type { ListingPage, Model } from '@useyampi/storefront-core/model'
import type { ReactNode } from 'react'
import { Grid, cardOptions } from './card'
import type { Settings } from './shared'

const SORT_ORDER: Sort[] = ['best_sellers', 'newest', 'rating', 'lowest_price', 'highest_price']
const LABELS = {
  count_one: '{count} produto',
  count_other: '{count} produtos',
  results_one: 'Ver {count} produto',
  results_other: 'Ver {count} produtos',
  filter: 'Filtrar',
  filters: 'Filtros',
  sortBy: 'Ordenar por',
  featured: 'Destaques',
  pagination: 'Paginação',
  previous: 'Anterior',
  next: 'Próxima',
}

export function findCategory(categories: Category[], slug: string) {
  for (const category of categories) {
    if (category.slug === slug) return { category, parent: null }
    const child = category.children?.data.find((child) => `${category.slug}/${child.slug}` === slug)
    if (child) return { category: child, parent: category }
  }
  return null
}

function around(page: number, pages: number) {
  const shown = [...new Set([1, page - 1, page, page + 1, pages])].filter((number) => number >= 1 && number <= pages).sort((a, b) => a - b)
  return shown.flatMap((number, index) => (index && number - shown[index - 1] > 1 ? [0, number] : [number]))
}

function Pagination({ state, pages, href }: { state: ListingState; pages: number; href(next: ListingState): string }) {
  return (
    <nav className="pagination" aria-label={LABELS.pagination}>
      {state.page > 1 && (
        <a href={href({ ...state, page: state.page - 1 })} rel="prev" className="pagination-step">
          {LABELS.previous}
        </a>
      )}
      <ol>
        {around(state.page, pages).map((number, index) => (
          <li key={number || `gap-${index}`}>
            {number === 0 ? (
              <span aria-hidden="true">…</span>
            ) : (
              <a href={href({ ...state, page: number })} aria-current={number === state.page ? 'page' : undefined}>
                {number}
              </a>
            )}
          </li>
        ))}
      </ol>
      {state.page < pages && (
        <a href={href({ ...state, page: state.page + 1 })} rel="next" className="pagination-step">
          {LABELS.next}
        </a>
      )}
    </nav>
  )
}

type Props = { model: Model; listing: ListingPage; settings: Settings; empty?: string; children?: ReactNode; after?: ReactNode }

export function ListingContent({ model, listing, settings, empty, children, after }: Props) {
  const { title, products, total, pages, state, base, extra, facets, description, siteUrl } = listing
  const found = listing.context === 'category' ? findCategory(model.store.categories, listing.slug) : null
  const parent = found?.parent ?? found?.category
  const siblings = settings.show_subcategories ? (parent?.children?.data ?? []) : []
  const href = (next: ListingState) => listingHref(base, next, extra)
  const sorts = SORT_ORDER.filter((sort) => settings[`sort_${sort}`] !== false)
  const options: [Sort | undefined, string][] = [[undefined, LABELS.featured], ...sorts.map((sort): [Sort, string] => [sort, SORTS[sort]])]
  const current = options.find(([sort]) => sort === state.sort_by)?.[1] ?? LABELS.featured
  const filtering = Object.values(state.filters ?? {}).flat().length
  const filters = (model.settings.listing_filters as string) || 'sidebar'
  const shown =
    filters === 'hidden' ? [] : facets.filter(({ param }) => (settings.filter_brands || !param.startsWith('brand')) && (settings.filter_categories || !param.startsWith('categor')))
  const about = settings.show_description !== false && description && state.page === 1 && (
    <section className="prose listing-about" dangerouslySetInnerHTML={{ __html: prose(description, 2) }} />
  )

  return (
    <div data-yampi-listing="" className="page listing" data-align={settings.title_align} data-filters={filters}>
      <header className="listing-head">
        {settings.show_breadcrumbs !== false && <Crumbs trail={found?.parent ? [{ name: found.parent.name, href: `/${found.parent.slug}` }] : []} current={title} siteUrl={siteUrl} />}
        <h1>{title}</h1>
        {settings.show_count !== false && <p className="listing-count">{plural(LABELS.count_one, LABELS.count_other, total)}</p>}
        {parent && siblings.length > 0 && (
          <nav aria-label="Subcategorias" className="chips">
            <a href={`/${parent.slug}`} aria-current={found?.parent ? undefined : 'page'}>
              Tudo
            </a>
            {siblings.map((child) => (
              <a key={child.id} href={`/${parent.slug}/${child.slug}`} aria-current={child.id === found?.category.id ? 'page' : undefined}>
                {child.name}
              </a>
            ))}
          </nav>
        )}
        {children}
      </header>

      <div className="toolbar">
        {shown.length > 0 && (
          <button className="filters-open" popoverTarget={FILTERS_ID}>
            {LABELS.filter}
            {filtering > 0 && <span className="toolbar-count">{filtering}</span>}
          </button>
        )}
        <button className="sort-open" popoverTarget="ordenar" aria-label={`${LABELS.sortBy}: ${current}`}>
          <span aria-hidden="true">{LABELS.sortBy}</span> <strong aria-hidden="true">{current}</strong>
        </button>
        <nav id="ordenar" popover="auto" className="sort-menu" aria-label={LABELS.sortBy}>
          <ul>
            {options.map(([sort, label]) => (
              <li key={label}>
                <a href={href({ ...state, sort_by: sort, page: 1 })} aria-current={sort === state.sort_by ? 'true' : undefined}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="listing-body">
        <Filters
          facets={shown}
          state={state}
          base={base}
          extra={extra}
          total={total}
          open={settings.filters_open === 'all' ? undefined : Number(settings.filters_open)}
          exclusive={settings.filters_exclusive}
          labels={LABELS}
        />
        <div className="listing-results">
          {products.length > 0 ? (
            <Grid products={products} options={cardOptions(model.settings)} columns={settings.columns ?? 3} mobile={settings.columns_mobile ?? 2} eager={4} />
          ) : (
            <p className="empty">{empty || 'Nenhum produto encontrado.'}</p>
          )}
          {pages > 1 && <Pagination state={state} pages={pages} href={href} />}
        </div>
      </div>
      {after}
      {about}
    </div>
  )
}

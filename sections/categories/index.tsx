import { https } from '@useyampi/store-components/lib/home'
import type { Category } from '@useyampi/store-components/lib/types'
import type { CategoryValue, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, EXAMPLE_IMAGE, Head, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

type Tile = { id: number; name: string; href: string; cover: string | null }

const EXAMPLES: Tile[] = [1, 2, 3, 4, 5].map((id) => ({ id: -id, name: 'Categoria', href: '/', cover: EXAMPLE_IMAGE }))

const tile = (category: Category, slug = category.slug): Tile => ({ id: category.id, name: category.name, href: `/${slug}`, cover: category.category_cover ? https(category.category_cover) : null })

function picked(store: Store, items: { category: CategoryValue | null; image: { url: string } | null }[]) {
  const all = new Map(store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])]).map((category) => [category.id, category]))
  return items.flatMap(({ category, image }) => {
    if (!category) return []
    const cover = image?.url ?? all.get(category.id)?.category_cover
    return [{ id: category.id, name: category.name, href: `/${category.slug}`, cover: cover ? https(cover) : null }]
  })
}

export default function Categories({ settings, store, preview }: Props) {
  const chosen = picked(store, settings.items)
  const tiles = chosen.length ? chosen : store.categories.length ? store.categories.map((category) => tile(category)) : preview ? EXAMPLES : []
  if (!tiles.length) return null
  const columns = settings.columns ?? 5

  return (
    <Block settings={settings} className="categories" data-layout={settings.layout} data-shape={settings.shape || undefined} style={{ '--columns': columns } as CSSProperties}>
      <Head settings={settings} />
      <ul className="category-list">
        {tiles.map((category) => (
          <li key={category.id}>
            <a href={category.href}>
              <span className="frame category-cover">
                {category.cover ? (
                  <Image src={category.cover} alt="" fill sizes={`(min-width: 900px) ${Math.round(100 / columns)}vw, 42vw`} />
                ) : (
                  <span className="category-initial" aria-hidden="true">
                    {category.name.charAt(0)}
                  </span>
                )}
              </span>
              <span className={settings.names !== false || !category.cover ? 'category-name' : 'sr-only'}>{category.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </Block>
  )
}

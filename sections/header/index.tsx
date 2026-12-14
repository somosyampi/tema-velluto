import { CartButton } from '@useyampi/store-components/cart'
import { CloseIcon, MenuIcon, SearchIcon } from '@useyampi/store-components/icons'
import { Menu } from '@useyampi/store-components/menu'
import { SearchBox } from '@useyampi/store-components/search'
import type { Props } from '../../src/shared'
import Image from '../../src/shims/image'

const CART_LABELS = { open_one: 'Abrir sacola, {count} item', open_other: 'Abrir sacola, {count} itens' }
const STYLES: Record<string, [layout: string, menu: string]> = { classic: ['center', 'inline'], inline: ['left', 'inline'], minimal: ['center', 'drawer'] }

export default function Header({ settings, store, model }: Props) {
  const { header_style: style, menu_mobile: mobile, header_sticky: sticky, header_transparent: transparent } = model.settings
  const [layout, menu] = STYLES[style as string] ?? STYLES.classic
  const promotions = settings.promotions ? store.promotions : []

  return (
    <header
      className="site-header"
      data-layout={layout}
      data-menu={menu}
      data-mobile={mobile ?? 'drawer'}
      data-sticky={sticky === false ? undefined : ''}
      data-transparent={transparent ? '' : undefined}
    >
      <div className="masthead">
        <button className="icon-button menu-open" popoverTarget="menu" aria-label="Abrir menu">
          <MenuIcon />
        </button>

        <a href="/" className="logo">
          {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="280px" loading="eager" /> : store.name}
        </a>

        <Menu label="Categorias">
          <div className="menu-head">
            <p className="eyebrow">Menu</p>
            <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
              <CloseIcon />
            </button>
          </div>
          <ul className="menu-list">
            {store.categories.map((category) => (
              <li key={category.id}>
                <a href={`/${category.slug}`}>{category.name}</a>
                {settings.subcategories && category.children?.data.length ? (
                  <ul>
                    {category.children.data.map((child) => (
                      <li key={child.id}>
                        <a href={`/${category.slug}/${child.slug}`}>{child.name}</a>
                      </li>
                    ))}
                    <li>
                      <a href={`/${category.slug}`} className="menu-all">
                        Ver tudo em {category.name}
                      </a>
                    </li>
                  </ul>
                ) : null}
              </li>
            ))}
            {promotions.map((promotion) => (
              <li key={promotion.slug}>
                <a href={`/promocoes/${promotion.slug}`} className="menu-sale">
                  {promotion.name}
                </a>
              </li>
            ))}
          </ul>
        </Menu>

        <div className="tools">
          <button className="icon-button search-open" popoverTarget="busca" aria-label="Buscar">
            <SearchIcon />
          </button>
          <CartButton labels={CART_LABELS} />
        </div>
      </div>

      <div id="busca" popover="auto" className="search-panel" aria-label="Busca">
        <SearchBox
          endpoint={model.searchUrl}
          storeId={store.id}
          complete={settings.search_complete !== false}
          popular={settings.search_popular !== false}
          terms={settings.search_terms?.split('\n')}
          panel="busca"
          labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
        />
        <button className="icon-button search-close" popoverTarget="busca" popoverTargetAction="hide" aria-label="Fechar busca">
          <CloseIcon />
        </button>
      </div>
    </header>
  )
}

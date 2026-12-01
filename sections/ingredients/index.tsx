import { Block, Frame, Head, type Props, type Settings } from '../../src/shared'

const EXAMPLES = [
  { name: 'Ácido hialurônico', text: 'Atrai e segura a água na pele, para uma hidratação que dura o dia inteiro.' },
  { name: 'Vitamina C', text: 'Ilumina, uniformiza o tom e protege a pele dos danos do dia a dia.' },
  { name: 'Niacinamida', text: 'Refina a textura e equilibra a oleosidade, sem pesar.' },
  { name: 'Óleo de rosa mosqueta', text: 'Nutre, devolve a maciez e deixa um perfume suave de rosa.' },
]

export default function Ingredients({ settings, preview }: Props) {
  const banner = settings.banners[0] ?? null
  const written = (settings.items as Settings[]).filter((item) => item.name)
  const items = written.length || !preview ? written : EXAMPLES
  if (!items.length) return null
  const layout = banner ? (items.length > 1 ? 'around' : 'side') : 'grid'
  const half = Math.ceil(items.length / 2)

  const list = (part: Settings[], offset = 0) => (
    <ol className="ingredient-list" start={offset + 1}>
      {part.map((item, index) => (
        <li key={index}>
          {settings.numbers !== false && (
            <span className="ingredient-number" aria-hidden="true">
              {String(offset + index + 1).padStart(2, '0')}
            </span>
          )}
          <h3>{item.name}</h3>
          {item.text && <p>{item.text}</p>}
        </li>
      ))}
    </ol>
  )

  return (
    <Block settings={settings} className="ingredients" data-layout={layout} data-shape={settings.shape || undefined}>
      <Head settings={settings} />
      <div className="ingredients-body">
        {banner ? (
          <>
            {list(items.slice(0, half))}
            <div className="ingredients-media">
              <Frame banner={banner} alt={banner.name} sizes="(min-width: 900px) 32vw, 80vw" />
            </div>
            {items.length > 1 && list(items.slice(half), half)}
          </>
        ) : (
          list(items)
        )}
      </div>
    </Block>
  )
}

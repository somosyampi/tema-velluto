import { Block, Frame, Head, type Props, type Settings } from '../../src/shared'

export default function Ingredients({ settings }: Props) {
  const banner = settings.banners[0] ?? null
  const items = (settings.items as Settings[]).filter((item) => item.name)
  if (!items.length) return null
  const around = Boolean(banner) && items.length > 1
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
    <Block settings={settings} className="ingredients" data-layout={around ? 'around' : 'grid'} data-shape={settings.shape || undefined}>
      <Head settings={settings} />
      <div className="ingredients-body">
        {around ? (
          <>
            {list(items.slice(0, half))}
            <div className="ingredients-media">
              <Frame banner={banner} alt={banner.name} sizes="(min-width: 900px) 32vw, 80vw" />
            </div>
            {list(items.slice(half), half)}
          </>
        ) : (
          list(items)
        )}
      </div>
    </Block>
  )
}

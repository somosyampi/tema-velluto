import type { CSSProperties } from 'react'
import { ICONS } from '../../src/icons'
import { Block, type Props, type Settings } from '../../src/shared'

export default function Perks({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null

  return (
    <Block settings={settings} className="perks" label="Vantagens da loja" style={{ '--perk-icon': settings.icon_color ?? undefined, '--count': items.length } as CSSProperties}>
      <ul>
        {items.map((item, index) => {
          const shape = ICONS[item.icon ?? '']

          return (
            <li key={index}>
              {shape && (
                <svg className="perk-icon" viewBox={shape.viewBox} fill="currentColor" aria-hidden="true">
                  {shape.paths.map(({ d, evenodd }) => (
                    <path key={d} d={d} fillRule={evenodd ? 'evenodd' : undefined} clipRule={evenodd ? 'evenodd' : undefined} />
                  ))}
                </svg>
              )}
              <p>
                {item.title && <strong>{item.title}</strong>}
                {item.text && <span>{item.text}</span>}
              </p>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}

import { LandingGuarantees } from '@useyampi/store-components/landing-guarantees'
import { ICONS } from '../../src/icons'
import type { Props } from '../../src/shared'

const ICON_NAMES: Record<string, string> = { truck: 'shipment', return: 'refresh', card: 'credit-card', chat: 'support', star: 'star-rating' }

function Shape({ name }: { name: string }) {
  const shape = ICONS[ICON_NAMES[name] ?? name]

  return (
    shape && (
      <svg viewBox={shape.viewBox} fill="currentColor" aria-hidden="true">
        {shape.paths.map(({ d, evenodd }) => (
          <path key={d} d={d} fillRule={evenodd ? 'evenodd' : undefined} clipRule={evenodd ? 'evenodd' : undefined} />
        ))}
      </svg>
    )
  )
}

export default function KitGuarantees({ settings, model }: Props) {
  return model.page === 'landing' && <LandingGuarantees settings={settings} icon={(name) => <Shape name={name} />} />
}

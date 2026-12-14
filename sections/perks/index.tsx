import type { Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { ICONS } from '../../src/icons'
import { Block, type Props, type Settings } from '../../src/shared'

// Sem itens escritos, valem as condições que a própria loja tem: nada é afirmado por ela.
function conditions({ payment_methods }: Store) {
  const installments = payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free ?? 0
  const pix = payment_methods.find((method) => method.type === 'pix')?.discount_percent ?? 0
  return [
    installments > 1 && { icon: 'credit-card', title: `Até ${installments}x sem juros`, text: 'No cartão de crédito' },
    pix > 0 && { icon: 'pix', title: `${pix}% off no Pix`, text: 'No pagamento à vista' },
    { icon: 'shipment', title: 'Frete no checkout', text: 'Calculado a partir do seu CEP' },
    { icon: 'lock', title: 'Compra segura', text: 'Pagamento num checkout protegido' },
  ].filter(Boolean) as Settings[]
}

export default function Perks({ settings, store }: Props) {
  const written = (settings.items as Settings[]).filter((item) => item.title || item.text)
  const items = written.length ? written : conditions(store)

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

import { toRoute } from '@useyampi/store-components/lib/routes'
import type { Store } from '@useyampi/storefront-core/model'
import { lines, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

function payment({ payment_methods }: Store) {
  const pix = payment_methods.find((method) => method.type === 'pix')?.discount_percent
  const installments = payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free
  return [pix ? `${pix}% off no Pix` : null, installments && installments > 1 ? `Até ${installments}x sem juros` : null].flatMap((text) => text ?? [])
}

export default function Announcement({ settings, store }: Props) {
  const written = lines(settings.messages)
  const messages = written.length ? written : payment(store)
  if (!messages.length) return null
  const list = (
    <ul>
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  )

  return (
    <div className="notice" data-only-home={settings.only_home || undefined} data-count={messages.length}>
      {settings.link ? <Link href={toRoute(settings.link, store.base_url)}>{list}</Link> : list}
    </div>
  )
}

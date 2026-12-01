import type { Props } from '../../src/shared'
import { Callout } from '../callout'

export default function Text({ settings, store }: Props) {
  return <Callout settings={settings} storeUrl={store.base_url} className="text-block" />
}

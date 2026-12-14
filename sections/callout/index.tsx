import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import { Action, Block, Title, cta, type Props, type Settings } from '../../src/shared'

export function Callout({ settings, storeUrl, className }: { settings: Settings; storeUrl: string; className: string }) {
  return (
    <Block settings={settings} className={className} data-align={settings.align} data-narrow={settings.narrow || undefined}>
      {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
      <Title text={settings.title ?? null} />
      {typeof settings.text === 'string' ? <Prose html={settings.text} /> : <RichText value={settings.text} />}
      <Action action={cta(settings)} storeUrl={storeUrl} />
    </Block>
  )
}

export default function CalloutSection({ settings, store }: Props) {
  return <Callout settings={settings} storeUrl={store.base_url} className="callout" />
}

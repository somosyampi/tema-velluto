import type { Banner } from '@useyampi/store-components/lib/home'
import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import { Action, Block, Frame, Title, cta, exampleBanner, examples, type Props } from '../../src/shared'

export default function Story({ settings, store, preview }: Props) {
  const banners: Banner[] = examples(settings.banners, preview, exampleBanner)
  const pair = banners.length > 1

  return (
    <Block settings={settings} className="story" data-side={settings.side} data-media={banners.length ? (pair ? 'pair' : 'one') : undefined} data-shape={settings.shape || undefined}>
      {banners.length > 0 && (
        <div className="story-media">
          {banners.map((banner) => (
            <Frame key={banner.id} banner={banner} alt={banner.name} sizes={pair ? '(min-width: 900px) 24vw, 46vw' : '(min-width: 900px) 46vw, 100vw'} />
          ))}
        </div>
      )}
      <div className="story-body">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <Title text={settings.title} />
        {typeof settings.text === 'string' ? <Prose html={settings.text} /> : <RichText value={settings.text} />}
        <Action action={cta(settings)} storeUrl={store.base_url} ghost />
      </div>
    </Block>
  )
}

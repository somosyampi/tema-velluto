import { Video } from '@useyampi/store-components/video'
import { Block, EXAMPLE_IMAGE, Head, Hint, type Props } from '../../src/shared'

export default function VideoSection({ settings, preview }: Props) {
  if (!settings.url && !preview) return null

  return (
    <Block settings={settings} className="video-section" data-narrow={settings.narrow || undefined}>
      <Head settings={settings} />
      {settings.url ? (
        <Video url={settings.url} title={settings.title ?? ''} sizes={settings.narrow ? '(min-width: 900px) 760px, 100vw' : '(min-width: 1200px) 1200px, 100vw'} />
      ) : (
        <>
          <div className="video-example">
            <img src={EXAMPLE_IMAGE} alt="" />
          </div>
          <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>
        </>
      )}
    </Block>
  )
}

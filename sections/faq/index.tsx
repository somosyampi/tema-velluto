import { RichText } from '@useyampi/store-components/rich-text'
import { Block, Head, type Props, type Settings } from '../../src/shared'

export default function Faq({ id, settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.question)
  if (!items.length) return null

  return (
    <Block settings={settings} className="faq" data-layout={settings.layout}>
      <Head settings={settings} />
      <div className="faq-list">
        {items.map((item, index) => (
          // O `name` faz do grupo um acordeão: abrir uma resposta fecha a outra, sem JavaScript.
          <details key={index} name={`faq-${id}`} open={settings.open_first && index === 0}>
            <summary>{item.question}</summary>
            <RichText value={item.answer} />
          </details>
        ))}
      </div>
    </Block>
  )
}

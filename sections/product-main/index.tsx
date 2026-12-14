import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { plain } from '@useyampi/store-components/lib/format'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Video } from '@useyampi/store-components/video'
import { Fragment, type ReactNode } from 'react'
import { lines, type Props } from '../../src/shared'
import { toneStyles, type Tone } from '../../src/tones'

export const PHOTO_SIZES = '(min-width: 900px) 52vw, 100vw'
export const THUMB = { width: 72, height: 90 }
export const TILE = { width: 480, height: 600 }
export const KIT_LABELS = { add: 'Adicionar kit à sacola' }

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

type Panel = { id: string; title: string; open?: boolean; content: ReactNode }

function Tabs({ panels }: { panels: Panel[] }) {
  return (
    <div className="info-tabs">
      {panels.map((panel, index) => (
        <Fragment key={panel.id}>
          <input type="radio" name="informacoes" id={`info-${panel.id}`} defaultChecked={index === 0} />
          <label htmlFor={`info-${panel.id}`}>{panel.title}</label>
        </Fragment>
      ))}
      {panels.map((panel) => (
        <section key={panel.id} className="info-panel" aria-label={panel.title}>
          {panel.content}
        </section>
      ))}
    </div>
  )
}

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const tones = toneStyles(product.variations, (model.settings.tones ?? []) as Tone[])
  const assurances = lines(settings.assurances)
  const gallery = (model.settings.product_gallery as string) || 'side'
  const side = settings.info_layout !== 'standard'
  const panels = [
    product.description && { id: 'descricao', title: 'Descrição', open: settings.description_open, content: <Prose html={product.description} /> },
    settings.show_specifications && product.specifications && { id: 'detalhes', title: 'Detalhes e modo de usar', content: <Specs html={product.specifications} /> },
    settings.show_shipping && {
      id: 'entrega',
      title: 'Entrega e trocas',
      content: (
        <div className="prose">
          <p>O frete e o prazo de entrega são calculados no checkout, a partir do seu CEP.</p>
          <ul>
            {store.pages.map((page) => (
              <li key={page.slug}>
                <a href={`/atendimento/${page.slug}`}>{page.name}</a>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
  ].filter((panel): panel is Panel => Boolean(panel))

  return (
    <div className="page product-page" data-gallery={gallery} data-info={side ? 'side' : undefined} data-tones={tones.toned || undefined} data-tiers={settings.tiers_style} data-kits={settings.kits_style}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {tones.css && <style>{tones.css}</style>}
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      <ProductView
        name={product.name}
        brand={settings.show_brand ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={settings.show_tiers ? product.tiers : []}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={settings.show_cashback ? store.cashbacks : []}
        cashbackFormat={settings.cashback_format}
        cashbackThreshold={settings.cashback_threshold}
        cashbackFrom={settings.cashback_from}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={PHOTO_SIZES}
        thumb={gallery === 'grid' ? TILE : THUMB}
        labels={{
          add: settings.add_label || 'Adicionar à sacola',
          groups: 'Outros tons e versões',
          ...(settings.tiers_title && { tiers: settings.tiers_title }),
          ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
          ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
        }}
      >
        {assurances.length > 0 && (
          <ul className="assurances">
            {assurances.map((assurance) => (
              <li key={assurance}>{assurance}</li>
            ))}
          </ul>
        )}
        {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { ...KIT_LABELS, eyebrow: settings.kits_title } : KIT_LABELS} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {side ? (
          panels.map((panel) =>
            panel.id === 'entrega' ? (
              <Accordion key={panel.id} title={panel.title}>
                {panel.content}
              </Accordion>
            ) : (
              <section key={panel.id} className="product-about">
                <h2 className="eyebrow">{panel.title}</h2>
                {panel.content}
              </section>
            ),
          )
        ) : model.settings.product_info === 'tabs' && panels.length > 1 ? (
          <Tabs panels={panels} />
        ) : (
          panels.map((panel) => (
            <Accordion key={panel.id} title={panel.title} open={panel.open}>
              {panel.content}
            </Accordion>
          ))
        )}
      </ProductView>
    </div>
  )
}

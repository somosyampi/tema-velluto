import { Grid, cardOptions } from '../../src/card'
import { Block, Head, Hint, type Props } from '../../src/shared'

export default function ProductRelated({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  if (!model.product.similars.length) return preview && <Hint>Este produto não tem produtos relacionados. A seção aparece nos que têm.</Hint>

  return (
    <Block settings={settings} className="shelf related">
      <Head settings={{ ...settings, align: 'center' }} />
      <Grid products={model.product.similars} options={cardOptions(model.settings)} columns={settings.columns ?? 4} />
    </Block>
  )
}

import { Rating } from '@useyampi/store-components/rating'
import type { ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Head, productHref, type Props } from '../../src/shared'

const example = (id: number): ReviewValue => ({
  id,
  rating: 5,
  name: 'Nome da cliente',
  message: 'O depoimento de quem comprou aparece aqui, com a nota que deu ao produto. Escolha as avaliações no campo da seção.',
  created_at: { date: '' },
  product: null,
})

export default function Testimonials({ settings, preview }: Props) {
  const reviews: ReviewValue[] = settings.reviews.length || !preview ? settings.reviews : [example(-1), example(-2), example(-3)]
  if (!reviews.length) return null

  return (
    <Block settings={settings} className="testimonials" data-layout={settings.layout} style={{ '--visible': settings.visible ?? 3 } as CSSProperties}>
      <Head settings={settings} />
      <ul className="quotes">
        {reviews.map((review) => (
          <li key={review.id} className="quote">
            <Rating value={review.rating} />
            <blockquote>
              <p>{review.message}</p>
            </blockquote>
            <p className="byline">
              <strong>{review.name}</strong>
              {settings.product !== false && review.product && <a href={productHref(review.product.slug)}>{review.product.name}</a>}
            </p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

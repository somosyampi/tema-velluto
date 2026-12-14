import type { Banner } from '@useyampi/store-components/lib/home'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import Image, { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })
export const examples = <T,>(found: T[], preview: boolean, make: (id: number) => T, count = 1) =>
  found.length || !preview ? found : Array.from({ length: count }, (_, index) => make(-1 - index))

export function Hint({ children }: { children: ReactNode }) {
  return <p className="placeholder-hint">{children}</p>
}

export const lines = (text: string | null) => (text ?? '').split('\n').map((line) => line.trim()).filter(Boolean)
export const cta = (settings: Settings, prefix = 'cta') =>
  settings[`${prefix}_label`] ? { label: settings[`${prefix}_label`] as string, link: (settings[`${prefix}_link`] as string | null) || '/' } : null

const italic = (line: string) => line.split('*').map((part, index) => (index % 2 ? <em key={index}>{part}</em> : part))

export function Title({ text, as: Tag = 'h2', className }: { text: string | null; as?: 'h1' | 'h2' | 'h3' | 'p'; className?: string }) {
  const rows = lines(text)
  if (!rows.length) return null
  return (
    <Tag className={className}>
      {rows.map((row, index) => (
        <span key={index}>{italic(row)}</span>
      ))}
    </Tag>
  )
}

type BlockProps = { settings: Settings; className: string; children: ReactNode; style?: CSSProperties; label?: string } & Record<`data-${string}`, unknown>

export function Block({ settings, className, children, style, label, ...data }: BlockProps) {
  const colors = { '--block-bg': settings.background ?? undefined, '--block-fg': settings.text_color ?? undefined, ...style } as CSSProperties

  return (
    <section
      className={`block ${className}`}
      data-space={settings.space ?? undefined}
      data-bg={settings.background ? '' : undefined}
      data-fg={settings.text_color ? '' : undefined}
      aria-label={label}
      style={colors}
      {...data}
    >
      {children}
    </section>
  )
}

export function Head({ settings, link, children }: { settings: Settings; link?: { label: string; href: string } | null; children?: ReactNode }) {
  const { eyebrow, title, text } = settings
  if (!eyebrow && !title && !text && !link && !children) return null

  return (
    <header className="head" data-align={settings.align ?? undefined}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Title text={title} />
      {text && <p className="lede">{text}</p>}
      {children}
      {link && (
        <a className="more" href={link.href}>
          {link.label}
        </a>
      )}
    </header>
  )
}

export function Action({ action, storeUrl, ghost = false }: { action: { label: string; link: string } | null; storeUrl: string; ghost?: boolean }) {
  if (!action) return null
  return (
    <Link href={toRoute(action.link, storeUrl)} className={ghost ? 'button button-ghost' : 'button'}>
      {action.label}
    </Link>
  )
}

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 720 }

export const artSize = (banner: Banner, art: 'desktop' | 'mobile' = 'desktop', fallback = PORTRAIT) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; storeUrl: string; sizes: string; priority?: boolean; className?: string; link?: boolean; alt?: string }

export function Art({ banner, storeUrl, sizes, priority = false, className, link = true, alt = banner.name }: ArtProps) {
  const linked = link && Boolean(banner.link)
  // A foto é o único conteúdo do link: sem alt, ele ficaria sem nome para quem usa leitor de tela.
  const common = { alt: linked ? alt || banner.name : alt, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...artSize(banner, 'desktop', WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...artSize(banner, 'mobile') }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return linked ? <Link href={toRoute(banner.link!, storeUrl)}>{picture}</Link> : picture
}

export function Frame({ banner, sizes, shape, alt = '', priority = false }: { banner: Banner; sizes: string; shape?: string; alt?: string; priority?: boolean }) {
  return (
    <span className="frame" data-shape={shape ?? undefined}>
      <Image src={banner.image_url} alt={alt} {...artSize(banner)} sizes={sizes} loading={priority ? 'eager' : 'lazy'} />
    </span>
  )
}

export const productHref = (slug: string) => `/${slug}/p`

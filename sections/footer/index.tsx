import { Payments } from '@useyampi/store-components/payments'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import type { CSSProperties } from 'react'
import type { Props } from '../../src/shared'
import { NETWORKS } from '../../src/social'

const cnpj = (digits: string) => digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')

export default function Footer({ settings, store, model }: Props) {
  const { company } = store
  const style = (model.settings.footer_style as string) || 'columns'
  const about = settings.about || store.description
  const profiles = Object.entries(NETWORKS).flatMap(([network, { label, icon }]) => {
    const url = settings[network] ? company.social[`${network}_url`] : null
    return url ? [{ network, label, icon, url }] : []
  })
  const whatsapp = settings.whatsapp ? company.whatsapp : null
  const phone = settings.phone ? company.phone : null
  const email = settings.email ? company.email : null
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`, company.address?.full_address].filter(Boolean).join(' · ')

  return (
    <footer className="site-footer" data-style={style}>
      <div className="footer-main">
        <div className="footer-brand">
          <p className="footer-name">{store.name}</p>
          {about && <p className="footer-about">{about}</p>}
          {profiles.length > 0 && (
            <ul className="social" aria-label="Redes sociais">
              {profiles.map((profile) => (
                <li key={profile.network}>
                  <a href={profile.url} target="_blank" rel="noopener" aria-label={profile.label}>
                    {profile.icon}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Categorias no rodapé">
          <h2>Categorias</h2>
          <ul>
            {store.categories.map((category) => (
              <li key={category.id}>
                <a href={`/${category.slug}`}>{category.name}</a>
              </li>
            ))}
          </ul>
        </nav>

        {store.pages.length > 0 && (
          <nav aria-label="Atendimento">
            <h2>Atendimento</h2>
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {(whatsapp || phone || email) && (
          <div>
            <h2>Fale com a gente</h2>
            <ul>
              {whatsapp && (
                <li>
                  <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
                    WhatsApp {whatsapp.formated_number}
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>{phone.formated_number}</a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>

      <div className="footer-base">
        {settings.payments && store.payments.length > 0 && <Payments payments={store.payments} />}
        {legal && <p className="footer-legal">{legal}</p>}
      </div>
      {style === 'brand' && (
        <p className="footer-mark" aria-hidden="true" style={{ '--chars': store.name.length } as CSSProperties}>
          {store.name}
        </p>
      )}
    </footer>
  )
}

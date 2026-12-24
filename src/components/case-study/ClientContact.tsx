import type { Dictionary } from '@/i18n/dictionary'
import type { ProjectMeta } from '@/lib/projects/schema'

type Props = {
  contact: NonNullable<ProjectMeta['contact']>
  dict: Dictionary['caseStudy']
}

const digits = (value: string) => value.replace(/[^0-9+]/g, '')

/** The client's public contact details, at the end of their case study (with their agreement). */
export function ClientContact({ contact, dict }: Props) {
  return (
    <section aria-labelledby="client-contact" className="border-t border-line gutter-x py-12">
      <h2 id="client-contact" className="label text-muted">
        {dict.contactTitle}
      </h2>
      <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {contact.whatsapp ? (
          <div>
            <dt className="label text-muted">{dict.whatsapp}</dt>
            <dd className="mt-2 text-lg">
              <a
                href={`https://wa.me/${digits(contact.whatsapp).replace('+', '')}`}
                className="underline decoration-line underline-offset-4 hover:text-accent"
              >
                {contact.whatsapp}
              </a>
            </dd>
          </div>
        ) : null}
        {contact.phones ? (
          <div>
            <dt className="label text-muted">{dict.phone}</dt>
            {contact.phones.map((phone) => (
              <dd key={phone} className="mt-2 text-lg">
                <a
                  href={`tel:${digits(phone)}`}
                  className="underline decoration-line underline-offset-4 hover:text-accent"
                >
                  {phone}
                </a>
              </dd>
            ))}
          </div>
        ) : null}
        {contact.social ? (
          <div>
            <dt className="label text-muted">{dict.social}</dt>
            <dd className="mt-2 text-lg">{contact.social}</dd>
          </div>
        ) : null}
        {contact.address ? (
          <div>
            <dt className="label text-muted">{dict.address}</dt>
            <dd className="mt-2 text-lg">{contact.address}</dd>
          </div>
        ) : null}
      </dl>
    </section>
  )
}

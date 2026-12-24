import { ButtonLink } from '@/components/ui/ButtonLink'
import type { Dictionary } from '@/i18n/dictionary'

type Props = { dict: Dictionary; calUrl: string }

/** Cal.com booking as an outbound link: no third-party script, no CSP exception. */
export function BookingCard({ dict, calUrl }: Props) {
  const c = dict.contact
  return (
    <section aria-labelledby="book-title" className="border-t border-line pt-6">
      <h2 id="book-title" className="text-h3 font-semibold">
        {c.bookTitle}
      </h2>
      <p className="mt-3 text-muted">{c.bookText}</p>
      <ButtonLink href={calUrl} external externalLabel={dict.a11y.external} className="mt-6">
        {c.bookCta}
      </ButtonLink>
    </section>
  )
}

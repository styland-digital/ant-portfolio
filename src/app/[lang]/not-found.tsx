import Link from 'next/link'

import en from '@/i18n/dictionaries/en.json'
import fr from '@/i18n/dictionaries/fr.json'

/**
 * Bilingual 404. not-found receives no params, and reading request headers here would make
 * every route dynamic, so both languages are shown instead.
 */
export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col justify-end gutter-x pt-40 pb-20">
      <p className="label text-accent">404</p>
      <h1 className="mt-6 text-display font-semibold">{fr.notFound.title}</h1>
      <p lang="en-US" className="mt-4 text-h3 font-semibold text-muted">
        {en.notFound.title}
      </p>
      <p className="mt-8 max-w-md text-lg text-muted">
        {fr.notFound.text} <span lang="en-US">{en.notFound.text}</span>
      </p>
      <div className="mt-10 flex gap-6 label">
        <Link href="/fr" className="min-h-11 content-center text-paper hover:text-accent">
          {fr.notFound.back} →
        </Link>
        <Link
          href="/en"
          lang="en-US"
          className="min-h-11 content-center text-muted hover:text-accent"
        >
          {en.notFound.back} →
        </Link>
      </div>
    </div>
  )
}

'use client'

import { useEffect, useState } from 'react'

const format = (locale: string) =>
  new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Africa/Douala',
    hour12: false,
  })

/** Studio local time (Douala), updated each minute. Rendered after mount to avoid hydration drift. */
export function LocalTime({ locale }: { locale: string }) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const fmt = format(locale)
    const tick = () => {
      setTime(fmt.format(new Date()))
    }
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => {
      window.clearInterval(id)
    }
  }, [locale])

  return (
    <span className="tabular-nums">
      Douala <span aria-hidden="true">/</span>{' '}
      <time suppressHydrationWarning>{time ?? '--:--'}</time>
    </span>
  )
}

import { LineReveal } from '@/components/motion/LineReveal'
import { Reveal } from '@/components/motion/Reveal'
import { Arrow } from '@/components/ui/Arrow'
import { Label } from '@/components/ui/Label'
import type { Dictionary } from '@/i18n/dictionary'

type Props = { dict: Dictionary['home'] }

/** Full-height hero: grid rules, bottom-left display title, intro column (ADR 0001). */
export function Hero({ dict }: Props) {
  return (
    <section className="relative flex min-h-svh flex-col justify-end gutter-x pt-40 pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-4 md:grid-cols-12"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className="border-l border-line/60 first:border-l-0 max-md:nth-[n+5]:hidden"
          />
        ))}
      </div>
      <div className="relative grid grid-cols-1 gap-8 md:grid-cols-12">
        <Reveal className="md:col-span-5 md:col-start-8">
          <Label index="01">{dict.eyebrow}</Label>
          <p className="mt-4 max-w-md text-lg text-paper/90 md:text-xl">{dict.intro}</p>
        </Reveal>
      </div>
      <LineReveal
        lines={dict.titleLines}
        className="relative mt-12 text-display font-semibold text-paper"
      />
      <div className="relative mt-10 flex items-center justify-between label text-muted">
        <span className="inline-flex items-center gap-2">
          {dict.scrollHint} <Arrow direction="down" />
        </span>
      </div>
    </section>
  )
}

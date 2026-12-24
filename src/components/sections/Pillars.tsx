import { Reveal } from '@/components/motion/Reveal'
import { Label } from '@/components/ui/Label'
import type { Dictionary } from '@/i18n/dictionary'

type Props = { dict: Dictionary['home'] }

/** The dual offer: design and engineering side by side, services as mono lists. */
export function Pillars({ dict }: Props) {
  return (
    <section aria-labelledby="pillars-title" className="bg-paper gutter-x py-20 text-ink md:py-28">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <Label index="02" className="text-muted-paper">
            Services
          </Label>
          <h2 id="pillars-title" className="mt-4 text-h2 font-semibold">
            {dict.pillarsTitle}
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:col-span-7">
          {dict.pillars.map((pillar, i) => (
            <Reveal key={pillar.index} delay={i * 0.08} className="border-t border-ink/20 pt-6">
              <p className="label text-muted-paper">[{pillar.index}]</p>
              <h3 className="mt-3 text-h3 font-semibold">{pillar.title}</h3>
              <p className="mt-3 text-muted-paper">{pillar.text}</p>
              <ul className="mt-6 space-y-2 label">
                {pillar.services.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

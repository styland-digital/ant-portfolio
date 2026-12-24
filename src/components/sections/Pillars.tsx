import { Reveal } from '@/components/motion/Reveal'
import { Arrow } from '@/components/ui/Arrow'
import { Label } from '@/components/ui/Label'
import type { Dictionary } from '@/i18n/dictionary'

type Props = { dict: Dictionary['home'] }

/** The offer as one chain: brand → product → audience, each practice with its services. */
export function Pillars({ dict }: Props) {
  return (
    <section aria-labelledby="pillars-title" className="bg-paper gutter-x py-20 text-ink md:py-28">
      <Reveal className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <Label index="02" className="text-muted-paper">
            {dict.pillarsLabel}
          </Label>
          <h2 id="pillars-title" className="mt-4 text-h2 font-semibold">
            {dict.pillarsTitle}
          </h2>
        </div>
        <p className="text-lg text-muted-paper md:col-span-6 md:col-start-7 md:self-end">
          {dict.pillarsIntro}
        </p>
      </Reveal>
      <ol className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
        {dict.pillars.map((pillar, i) => (
          <Reveal
            as="li"
            key={pillar.index}
            delay={i * 0.08}
            className="border-t border-ink/20 pt-6"
          >
            <p className="flex items-center gap-2 label text-muted-paper">
              <span>[{pillar.index}]</span>
              <span>{pillar.step}</span>
              {i < dict.pillars.length - 1 ? (
                <Arrow className="ml-auto hidden size-3 md:block" />
              ) : null}
            </p>
            <h3 className="mt-3 text-h3 font-semibold">{pillar.title}</h3>
            <p className="mt-3 text-muted-paper">{pillar.text}</p>
            <ul className="mt-6 space-y-2 label">
              {pillar.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

import { Reveal } from '@/components/motion/Reveal'
import { Label } from '@/components/ui/Label'
import type { Dictionary } from '@/i18n/dictionary'

type Props = { dict: Dictionary['home'] }

export function Process({ dict }: Props) {
  return (
    <section aria-labelledby="process-title" className="gutter-x py-20 md:py-28">
      <Label index="04">{dict.processTitle}</Label>
      <h2 id="process-title" className="sr-only">
        {dict.processTitle}
      </h2>
      <ol className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {dict.process.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 0.08} className="border-t border-line pt-6">
            <p className="label text-accent">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-3 text-h3 font-semibold">{step.title}</h3>
            <p className="mt-3 text-muted">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

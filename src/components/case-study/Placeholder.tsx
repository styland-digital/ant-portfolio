type Props = { label: string; ratio?: '16/9' | '4/3' | '1/1' | '9/16' }

const ratios = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '1/1': 'aspect-square',
  '9/16': 'aspect-[9/16] max-w-sm',
} as const

/** Explicit media slot for visuals the studio has not delivered yet. Never a fake image. */
export function Placeholder({ label, ratio = '16/9' }: Props) {
  return (
    <figure
      className={`not-prose my-12 flex items-center justify-center border border-dashed border-line ${ratios[ratio]}`}
    >
      <figcaption className="px-6 text-center label text-muted">{label}</figcaption>
    </figure>
  )
}

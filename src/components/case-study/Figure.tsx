import Image from 'next/image'

type Props = { src: string; alt: string; width: number; height: number; caption?: string }

export function Figure({ src, alt, width, height, caption }: Props) {
  return (
    <figure className="not-prose my-12">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1024px) 66vw, 100vw"
        className="h-auto w-full"
      />
      {caption ? <figcaption className="mt-3 label text-muted">{caption}</figcaption> : null}
    </figure>
  )
}

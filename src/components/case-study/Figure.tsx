import Image from 'next/image'

type Props = { src: string; alt: string; width: number; height: number; caption?: string }

/**
 * Case-study image. The button opens it in the image viewer (see ImageViewer): the click is
 * handled there by delegation, so this stays a Server Component. Its accessible name is the alt.
 */
export function Figure({ src, alt, width, height, caption }: Props) {
  return (
    <figure className="not-prose my-12">
      <button
        type="button"
        data-viewer-src={src}
        data-viewer-width={width}
        data-viewer-height={height}
        data-viewer-caption={caption}
        aria-haspopup="dialog"
        className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          draggable={false}
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="h-auto w-full"
        />
      </button>
      {caption ? <figcaption className="mt-3 label text-muted">{caption}</figcaption> : null}
    </figure>
  )
}

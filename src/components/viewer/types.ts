export type ViewerImage = {
  src: string
  alt: string
  width: number
  height: number
  caption: string | undefined
}

export type ViewerDict = {
  label: string
  close: string
  previous: string
  next: string
  counter: string
}

/** Reads the images of a case study from the Figure buttons, in reading order. */
export function collectImages(root: HTMLElement): {
  buttons: HTMLButtonElement[]
  images: ViewerImage[]
} {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('button[data-viewer-src]')]
  const images = buttons.map((button) => ({
    src: button.dataset.viewerSrc ?? '',
    alt: button.querySelector('img')?.alt ?? '',
    width: Number(button.dataset.viewerWidth),
    height: Number(button.dataset.viewerHeight),
    caption: button.dataset.viewerCaption,
  }))
  return { buttons, images }
}

'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import {
  formatCounter,
  moveForKey,
  moveForSwipe,
  moveIndex,
  type ViewerMove,
} from '@/lib/viewer/navigation'

import type { ViewerDict, ViewerImage } from './types'
import { ViewerControls } from './ViewerControls'

type Props = {
  images: ViewerImage[]
  initialIndex: number
  dict: ViewerDict
  protect: boolean
  onClose: () => void
}

/** Native modal <dialog>: focus trap, Escape and the top layer come from the platform. */
export function ViewerDialog({ images, initialIndex, dict, protect, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(initialIndex)
  const count = images.length
  const image = images[index]

  const go = (move: ViewerMove) => {
    setIndex((current) => moveIndex(current, move, count))
  }

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    element.showModal()
    document.documentElement.style.overflow = 'hidden'
    let swipeStart: number | null = null
    const step = (move: ViewerMove | undefined) => {
      if (move) setIndex((current) => moveIndex(current, move, count))
    }
    const onKeyDown = (event: KeyboardEvent) => {
      const move = moveForKey(event.key)
      if (!move) return
      event.preventDefault()
      step(move)
    }
    // A click on the backdrop or the empty stage (not on the image or a control) closes.
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.matches('dialog, [data-viewer-stage]')) {
        element.close()
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      swipeStart = event.clientX
    }
    const onPointerUp = (event: PointerEvent) => {
      if (swipeStart !== null) step(moveForSwipe(event.clientX - swipeStart))
      swipeStart = null
    }
    element.addEventListener('keydown', onKeyDown)
    element.addEventListener('click', onClick)
    element.addEventListener('pointerdown', onPointerDown)
    element.addEventListener('pointerup', onPointerUp)
    return () => {
      document.documentElement.style.overflow = ''
      element.removeEventListener('keydown', onKeyDown)
      element.removeEventListener('click', onClick)
      element.removeEventListener('pointerdown', onPointerDown)
      element.removeEventListener('pointerup', onPointerUp)
    }
  }, [count])

  if (!image) return null

  return (
    <dialog
      ref={dialog}
      aria-label={dict.label}
      data-lenis-prevent
      data-protected={protect ? '' : undefined}
      onClose={onClose}
      className="m-0 h-dvh max-h-none w-dvw max-w-none bg-ink/95 p-0 text-paper backdrop:bg-ink/80 open:flex open:flex-col motion-safe:open:animate-[viewer-in_200ms_var(--ease-out-expo)]"
    >
      <ViewerControls
        dict={dict}
        counter={formatCounter(dict.counter, index, count)}
        single={count < 2}
        onMove={go}
        onClose={() => dialog.current?.close()}
      />
      <div
        data-viewer-stage
        className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center overflow-hidden gutter-x"
      >
        <div className="relative">
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            draggable={false}
            className="h-auto max-h-[calc(100dvh-10rem)] w-auto max-w-full object-contain select-none motion-safe:animate-[viewer-in_200ms_var(--ease-out-expo)]"
          />
          {/* Catches right-click and long-press so the browser has no image to save. */}
          {protect ? <div aria-hidden="true" className="absolute inset-0" /> : null}
        </div>
      </div>
      <p className="relative z-10 min-h-12 gutter-x py-4 label text-muted">{image.caption ?? ''}</p>
      {[moveIndex(index, 'previous', count), moveIndex(index, 'next', count)].map((i) => {
        const near = images[i]
        return near && i !== index ? (
          <Image
            key={`near-${near.src}`}
            src={near.src}
            alt=""
            width={near.width}
            height={near.height}
            sizes="100vw"
            loading="eager"
            className="hidden"
          />
        ) : null
      })}
    </dialog>
  )
}

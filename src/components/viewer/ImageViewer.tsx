'use client'

import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react'

import { collectImages, type ViewerDict, type ViewerImage } from './types'
import { ViewerDialog } from './ViewerDialog'

type Props = { children: ReactNode; dict: ViewerDict; protect: boolean }

type Open = { images: ViewerImage[]; index: number; trigger: HTMLButtonElement }

/**
 * Wraps a case study's body. Activating a Figure button opens every image of the project in
 * a full-screen viewer (arrow keys, swipe, Home/End, Escape). Clicks are delegated: the
 * Figures stay Server Components. With protection on, context menu and drag are blocked.
 */
export function ImageViewer({ children, dict, protect }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<Open | null>(null)

  useEffect(() => {
    const element = root.current
    if (!element) return
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      const trigger = event.target.closest<HTMLButtonElement>('button[data-viewer-src]')
      if (!trigger) return
      const { buttons, images } = collectImages(element)
      setOpen({ images, index: Math.max(0, buttons.indexOf(trigger)), trigger })
    }
    const onContextMenu = (event: MouseEvent) => {
      if (event.target instanceof HTMLImageElement) event.preventDefault()
    }
    const onDragStart = (event: DragEvent) => {
      event.preventDefault()
    }
    element.addEventListener('click', onClick)
    if (protect) {
      element.addEventListener('contextmenu', onContextMenu)
      element.addEventListener('dragstart', onDragStart)
    }
    return () => {
      element.removeEventListener('click', onClick)
      element.removeEventListener('contextmenu', onContextMenu)
      element.removeEventListener('dragstart', onDragStart)
    }
  }, [protect])

  const onClose = useCallback(() => {
    setOpen((current) => {
      current?.trigger.focus()
      return null
    })
  }, [])

  return (
    <div ref={root}>
      {children}
      {open ? (
        <ViewerDialog
          images={open.images}
          initialIndex={open.index}
          dict={dict}
          protect={protect}
          onClose={onClose}
        />
      ) : null}
    </div>
  )
}

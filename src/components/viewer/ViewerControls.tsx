import type { ViewerMove } from '@/lib/viewer/navigation'

import type { ViewerDict } from './types'

type Props = {
  dict: ViewerDict
  counter: string
  single: boolean
  onMove: (move: ViewerMove) => void
  onClose: () => void
}

const button =
  'inline-flex min-h-11 min-w-11 items-center justify-center label text-muted transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-accent'

/** Top bar of the viewer: counter (announced), previous / next, close. */
export function ViewerControls({ dict, counter, single, onMove, onClose }: Props) {
  return (
    <div className="relative z-10 flex items-center justify-between gap-4 gutter-x py-3">
      <p aria-live="polite" className="label text-muted">
        {counter}
      </p>
      <div className="flex items-center gap-2">
        {single ? null : (
          <>
            <button
              type="button"
              className={button}
              onClick={() => {
                onMove('previous')
              }}
            >
              <span aria-hidden="true">←&nbsp;</span>
              {dict.previous}
            </button>
            <button
              type="button"
              className={button}
              onClick={() => {
                onMove('next')
              }}
            >
              {dict.next}
              <span aria-hidden="true">&nbsp;→</span>
            </button>
          </>
        )}
        <button type="button" className={`${button} text-paper`} onClick={onClose}>
          {dict.close}
          <span aria-hidden="true">&nbsp;×</span>
        </button>
      </div>
    </div>
  )
}

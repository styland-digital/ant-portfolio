'use client'

import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'

type Props = { lines: readonly string[]; className?: string }

const EASE = [0.22, 1, 0.36, 1] as const

/** Display title revealed line by line through a mask. Screen readers get the full sentence. */
export function LineReveal({ lines, className }: Props) {
  const reduce = useReducedMotion()
  return (
    <h1 className={className}>
      <span className="sr-only">{lines.join(' ')}</span>
      {lines.map((line, i) => (
        <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
          <m.span
            className="block"
            initial={reduce ? false : { y: '105%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.15 + i * 0.09 }}
          >
            {line}
          </m.span>
        </span>
      ))}
    </h1>
  )
}

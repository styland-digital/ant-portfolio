'use client'

import * as m from 'motion/react-m'
import type { ReactNode } from 'react'

type Props = { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' }

const EASE = [0.22, 1, 0.36, 1] as const

/** Fades and lifts content into view once. With reduced motion, MotionConfig skips the transform. */
export function Reveal({ children, delay = 0, className, as = 'div' }: Props) {
  const Tag = as === 'li' ? m.li : m.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Tag>
  )
}

'use client'

import { useEffect, useId, useRef, useState } from 'react'

import { type NavItem, NavLinks } from './NavLinks'

type Props = { items: readonly NavItem[]; openLabel: string; closeLabel: string; navLabel: string }

/** Full-screen menu for small screens. Escape closes it and focus returns to the toggle. */
export function MobileMenu({ items, openLabel, closeLabel, navLabel }: Props) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className="md:hidden">
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          setOpen((v) => !v)
        }}
        className="relative z-50 inline-flex min-h-11 items-center label"
      >
        {open ? closeLabel : openLabel}
      </button>
      <nav
        id={id}
        aria-label={navLabel}
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col justify-end bg-ink gutter-x pb-12"
      >
        <NavLinks
          items={items}
          className="flex flex-col gap-2 text-h2"
          onNavigate={() => {
            setOpen(false)
          }}
        />
      </nav>
    </div>
  )
}

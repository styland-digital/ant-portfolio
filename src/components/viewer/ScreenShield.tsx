'use client'

import { useEffect } from 'react'

import { isBlockedShortcut } from '@/lib/viewer/protection'

const SHIELD_MS = 1500

/**
 * Deterrent only: no web page can stop a screenshot. Protected images blur while the window
 * is in the background (most capture tools take focus first, like Win+Shift+S) and briefly
 * after Print Screen; Ctrl/Cmd+S and Ctrl/Cmd+P are swallowed. Renders nothing.
 */
export function ScreenShield() {
  useEffect(() => {
    const root = document.documentElement
    let timer: number | undefined
    const shield = (on: boolean) => {
      if (on) root.dataset.shield = ''
      else delete root.dataset.shield
    }
    const onBlur = () => {
      shield(true)
    }
    const onFocus = () => {
      shield(false)
    }
    const onVisibility = () => {
      shield(document.visibilityState === 'hidden')
    }
    const onKey = (event: KeyboardEvent) => {
      if (isBlockedShortcut(event)) event.preventDefault()
      if (event.key !== 'PrintScreen') return
      shield(true)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        shield(!document.hasFocus())
      }, SHIELD_MS)
      // Best effort: overwrite what the capture put in the clipboard (needs focus).
      if ('clipboard' in navigator) void navigator.clipboard.writeText('').catch(() => undefined)
    }
    window.addEventListener('blur', onBlur)
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', onKey)
    return () => {
      window.clearTimeout(timer)
      shield(false)
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keyup', onKey)
    }
  }, [])
  return null
}

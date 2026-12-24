import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

type Props = {
  id: string
  label: string
  error?: string | undefined
  children: (props: {
    id: string
    'aria-invalid': boolean
    'aria-describedby'?: string
  }) => ReactNode
  className?: string
}

export const inputClass =
  'w-full border-b border-line bg-transparent py-3 text-lg text-paper placeholder:text-muted/60 focus:border-accent focus:outline-none aria-[invalid=true]:border-accent'

/** Label + control + error message wired with aria-invalid / aria-describedby. */
export function Field({ id, label, error, children, className }: Props) {
  const errorId = `${id}-error`
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="label text-muted">
        {label}
      </label>
      {children({
        id,
        'aria-invalid': Boolean(error),
        ...(error ? { 'aria-describedby': errorId } : {}),
      })}
      {error ? (
        <p id={errorId} className="text-sm text-accent">
          {error}
        </p>
      ) : null}
    </div>
  )
}

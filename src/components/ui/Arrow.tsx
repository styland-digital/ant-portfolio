import { cn } from '@/lib/cn'

type Props = { className?: string; direction?: 'right' | 'up-right' | 'down' }

const rotation = { right: '', 'up-right': '-rotate-45', down: 'rotate-90' } as const

export function Arrow({ className, direction = 'right' }: Props) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={cn('inline-block shrink-0', rotation[direction], className)}
    >
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  )
}

import type { MDXComponents } from 'mdx/types'

import { Figure } from '@/components/case-study/Figure'
import { Placeholder } from '@/components/case-study/Placeholder'

const components: MDXComponents = { Figure, Placeholder }

export function useMDXComponents(): MDXComponents {
  return components
}

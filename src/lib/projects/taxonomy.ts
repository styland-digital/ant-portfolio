/** Project vocabulary. Deliberately free of zod: the work index ships it to the browser. */
export const disciplines = [
  'branding',
  'identity',
  'packaging',
  'illustration',
  'art-direction',
  'web-design',
  'product-design',
  'full-stack',
  'saas',
  'ai',
  'mobile',
  'campaign',
  'social-media',
  'content',
] as const

export const categories = ['design', 'development', 'communication'] as const
export type Category = (typeof categories)[number]

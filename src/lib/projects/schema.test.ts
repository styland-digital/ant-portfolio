import { describe, expect, it } from 'vitest'

import { projectMetaSchema } from './schema'

const base = {
  title: 'Projet',
  client: 'Client',
  year: 2026,
  category: 'design',
  disciplines: ['branding'],
  services: ['Logo'],
  summary: 'Une étude de cas suffisamment longue pour le schéma.',
  cover: { src: '/projects/projet/00-couverture.jpg', alt: 'Couverture' },
  accent: '#ff3d7f',
  order: 1,
}

describe('projectMetaSchema contact', () => {
  it('accepts several public phone numbers and a social handle', () => {
    const meta = projectMetaSchema.parse({
      ...base,
      contact: { phones: ['+237 695 288 689', '+237 687 259 020'], social: 'Speed Delivery' },
    })
    expect(meta.contact?.phones).toHaveLength(2)
    expect(meta.concept).toBe(false)
  })

  it('rejects unknown contact keys and malformed numbers', () => {
    expect(() =>
      projectMetaSchema.parse({ ...base, contact: { phone: '+237 651 486 142' } }),
    ).toThrow()
    expect(() =>
      projectMetaSchema.parse({ ...base, contact: { phones: ['appelez-nous'] } }),
    ).toThrow()
  })
})

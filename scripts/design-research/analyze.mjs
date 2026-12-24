/**
 * Runs inside a captured page (page.evaluate). Extracts factual, checkable design
 * signals — never opinions. Opinions belong to the design-director agent.
 */
export function analyzePage() {
  const pick = (sel) => document.querySelector(sel)
  const style = (el) => (el ? getComputedStyle(el) : null)
  const typeOf = (sel) => {
    const s = style(pick(sel))
    return s
      ? {
          font: s.fontFamily,
          size: s.fontSize,
          weight: s.fontWeight,
          lineHeight: s.lineHeight,
          letterSpacing: s.letterSpacing,
          transform: s.textTransform,
        }
      : null
  }

  const colors = new Map()
  for (const el of [...document.querySelectorAll('body, body *')].slice(0, 1500)) {
    const s = getComputedStyle(el)
    for (const c of [s.color, s.backgroundColor]) {
      if (c && c !== 'rgba(0, 0, 0, 0)') colors.set(c, (colors.get(c) ?? 0) + 1)
    }
  }

  const w = window
  return {
    title: document.title,
    description: pick('meta[name="description"]')?.getAttribute('content') ?? null,
    lang: document.documentElement.lang || null,
    typography: {
      h1: typeOf('h1'),
      h2: typeOf('h2'),
      body: typeOf('p'),
      nav: typeOf('nav a, header a'),
    },
    palette: [...colors.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([c, n]) => ({ color: c, uses: n })),
    structure: {
      sections: document.querySelectorAll('section').length,
      headings: [...document.querySelectorAll('h1, h2')]
        .slice(0, 20)
        .map((h) => `${h.tagName}: ${h.textContent.trim().slice(0, 80)}`),
      navLinks: [...document.querySelectorAll('nav a, header a')]
        .slice(0, 15)
        .map((a) => a.textContent.trim())
        .filter(Boolean),
      images: document.images.length,
      videos: document.querySelectorAll('video').length,
      canvases: document.querySelectorAll('canvas').length,
      pageHeightPx: document.documentElement.scrollHeight,
    },
    motionStack: {
      gsap: Boolean(w.gsap),
      scrollTrigger: Boolean(w.ScrollTrigger),
      lenis: Boolean(w.Lenis || w.lenis || document.documentElement.classList.contains('lenis')),
      locomotive: Boolean(document.querySelector('[data-scroll-container]')),
      three: Boolean(w.THREE || document.querySelector('canvas[data-engine]')),
      webgl: [...document.querySelectorAll('canvas')].some((c) => {
        try {
          return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
        } catch {
          return false
        }
      }),
      barba: Boolean(w.barba),
      framer: Boolean(document.querySelector('[data-framer-component-type], [data-framer-name]')),
      webflow: Boolean(document.documentElement.dataset.wfPage),
      next: Boolean(
        document.getElementById('__next') ||
        w.__NEXT_DATA__ ||
        document.querySelector('script[src*="/_next/"]'),
      ),
    },
    a11y: {
      imgsWithoutAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
      hasSkipLink: Boolean(
        document.querySelector('a[href="#main"], a[href="#content"], .skip-link'),
      ),
      landmarks: ['header', 'nav', 'main', 'footer'].filter((t) => document.querySelector(t)),
      reducedMotionCss: [...document.styleSheets].some((sh) => {
        try {
          return [...sh.cssRules].some((r) => r.conditionText?.includes('prefers-reduced-motion'))
        } catch {
          return false
        }
      }),
    },
  }
}

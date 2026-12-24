/**
 * Curated, trusted design-reference sources. Agents must only cite references
 * collected from these sources (or URLs the user provides).
 * Each listing has an `extract` run in the page to pull entries (title + url + image).
 */
export const SOURCES = {
  'awwwards-portfolio': {
    label: 'Awwwards — Portfolio category (winners)',
    url: 'https://www.awwwards.com/websites/portfolio/',
    selector: 'a[href*="/sites/"]',
  },
  'awwwards-agency': {
    label: 'Awwwards — Agency / studio sites',
    url: 'https://www.awwwards.com/websites/agency/',
    selector: 'a[href*="/sites/"]',
  },
  'awwwards-sotd': {
    label: 'Awwwards — Sites of the Day',
    url: 'https://www.awwwards.com/websites/sites_of_the_day/',
    selector: 'a[href*="/sites/"]',
  },
  'cssda-portfolio': {
    label: 'CSS Design Awards — Portfolio winners',
    url: 'https://www.cssdesignawards.com/website-gallery?cat=portfolio',
    selector: 'a[href*="/sites/"]',
  },
  'dribbble-studio-portfolio': {
    label: 'Dribbble — studio portfolio website shots',
    url: 'https://dribbble.com/search/studio-portfolio-website',
    selector: 'a[href*="/shots/"]',
  },
  'dribbble-branding': {
    label: 'Dribbble — branding case presentation',
    url: 'https://dribbble.com/search/branding-case-study',
    selector: 'a[href*="/shots/"]',
  },
  godly: {
    label: 'Godly — curated web design',
    url: 'https://godly.website/',
    selector:
      'a[href^="http"]:not([href*="x.com"]):not([href*="twitter.com"]):not([href*="godly.website"])',
  },
  siteinspire: {
    label: 'SiteInspire — portfolio',
    url: 'https://www.siteinspire.com/websites?categories=19',
    selector: 'a[href*="/website/"]',
  },
}

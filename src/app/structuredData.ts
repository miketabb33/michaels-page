import { SITE_URL, SITE_IMAGE } from './siteMetadata'
import { MichaelTabb } from '../components/profile/Profile'

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: MichaelTabb.name,
      jobTitle: MichaelTabb.title,
      url: SITE_URL,
      image: `${SITE_URL}${SITE_IMAGE}`,
      email: `mailto:${MichaelTabb.email}`,
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'NH',
        addressCountry: 'US',
      },
      sameAs: ['https://www.linkedin.com/in/michael-tabb-24b34488/', 'https://github.com/miketabb33'],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#business`,
      name: 'Tabb Labs',
      url: SITE_URL,
      image: `${SITE_URL}${SITE_IMAGE}`,
      email: MichaelTabb.email,
      founder: { '@id': `${SITE_URL}/#person` },
      areaServed: 'US',
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'NH',
        addressCountry: 'US',
      },
      priceRange: '$$',
    },
  ],
}

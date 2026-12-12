import { SITE_URL, SITE_IMAGE, SITE_DESCRIPTION } from './siteMetadata'
import { MichaelTabb } from '../components/profile/Profile'

const SAME_AS = ['https://www.linkedin.com/in/michael-tabb-24b34488/', 'https://github.com/miketabb33']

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
        addressLocality: 'Somersworth',
        addressRegion: 'NH',
        postalCode: '03878',
        addressCountry: 'US',
      },
      sameAs: SAME_AS,
      worksFor: { '@id': `${SITE_URL}/#business` },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#business`,
      name: 'Tabb Labs',
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      image: `${SITE_URL}${SITE_IMAGE}`,
      email: MichaelTabb.email,
      founder: { '@id': `${SITE_URL}/#person` },
      areaServed: [
        { '@type': 'State', name: 'New Hampshire' },
        { '@type': 'AdministrativeArea', name: 'Southern Maine' },
        { '@type': 'City', name: 'Boston, MA' },
      ],
      sameAs: SAME_AS,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Somersworth',
        addressRegion: 'NH',
        postalCode: '03878',
        addressCountry: 'US',
      },
      priceRange: '$$',
    },
  ],
}

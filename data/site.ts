/**
 * Global laboratory information and navigation.
 * Edit this file to update contact details, external links or the navbar.
 */

export const lab = {
  shortName: 'LOOTS',
  name: 'Laboratory for Optics and Optical Thin Films',
  division: 'Division of Materials Physics',
  institute: 'Ruđer Bošković Institute',
  address: ['Bijenička cesta 54', '10000 Zagreb, Croatia'],
  email: 'Jordi.Sancho.Parramon@irb.hr',
  phone: '+385 1 457 1247',
  links: {
    rbi: 'https://www.irb.hr/eng',
    division: 'https://www.irb.hr/eng/Divisions/Division-of-Materials-Physics',
    official:
      'https://www.irb.hr/eng/Divisions/Division-of-Materials-Physics/Laboratory-for-optics-and-optical-thin-films',
    services:
      'https://www.irb.hr/eng/Divisions/Division-of-Materials-Physics/Laboratory-for-optics-and-optical-thin-films/Services/Thin-film-fabrication-Optical-characterization',
    fulir: 'https://fulir.irb.hr',
    github: 'https://github.com/hrishis0218/loots-website',
  },
} as const

export const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/research', label: 'Research' },
  { href: '/projects', label: 'Projects' },
  { href: '/facilities', label: 'Facilities' },
  { href: '/team', label: 'Team' },
  { href: '/publications', label: 'Publications' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
] as const

export const secondaryNav = [
  { href: '/news', label: 'News' },
  { href: '/collaborations', label: 'Collaborations & funding' },
] as const

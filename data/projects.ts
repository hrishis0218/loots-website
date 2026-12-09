/**
 * Research projects. Set `status` to 'active' or 'completed'.
 * Omit any field that is unknown; the page hides missing fields.
 */

export type Project = {
  slug: string
  acronym?: string
  title: string
  pi: string
  funder: string
  identifier?: string
  start?: string
  end?: string
  status: 'active' | 'completed'
  description: string[]
  topics?: string[]
  partners?: string[]
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    slug: 'potentials',
    acronym: 'POTENTIALS',
    title: 'Plasmon-Assisted Secondary Nucleation and Growth of Nanoparticles',
    pi: 'Stefano Antonio Mezzasalma',
    funder: 'Croatian Science Foundation (HRZZ)',
    identifier: 'HRZZ-IP-2022-10-3456',
    start: '31 December 2023',
    end: '30 December 2027',
    status: 'active',
    description: [
      'POTENTIALS investigates the role of plasmonic excitation in secondary nucleation and growth processes of nanoparticles.',
      'The project combines statistical physics, theoretical investigations, numerical nano-optical modelling and experimental research to understand how light-induced processes influence nanoparticle formation, growth and morphology. Research addresses the relationship between optical excitation, plasmonic phenomena, photothermal effects and nanoscale material evolution.',
    ],
    partners: ['Centro de Física de Materiales (CFM), Spain', 'Institut national de la recherche scientifique (INRS), Canada'],
    links: [
      { label: 'RBI project page', href: 'https://www.irb.hr/Istrazivanja/Projekti/Sekundarna-nukleacija-i-rast-nanocestica-uz-pomoc-plazmona' },
      { label: 'CroRIS', href: 'https://www.croris.hr/projekti/projekt/11787' },
      { label: 'FULIR', href: 'http://fulir.irb.hr/11605/' },
    ],
  },
  {
    slug: 'metacuc',
    acronym: 'METACUC',
    title: 'Metal Composites for Ultrathin Infrared Coatings',
    pi: 'Jordi Sancho Parramon',
    funder: 'Croatian Science Foundation (HRZZ)',
    identifier: 'IP-2019-04-5424',
    start: '1 February 2020',
    end: '31 January 2024',
    status: 'completed',
    description: [
      'METACUC investigated metal-based composite materials for the development of ultrathin infrared optical coatings. Highly absorbing materials provide opportunities for achieving strong optical interference in films substantially thinner than the operating wavelength.',
      'The project explored the optical properties of metallic and metal–dielectric nanostructured materials, focusing on controlling absorption, reflection and transmission in the infrared. Research combined material fabrication, optical characterisation, thermal modification, optical modelling and investigations of the effective dielectric properties of nanostructured materials.',
    ],
    topics: [
      'Ultrathin infrared coatings',
      'Strong interference in absorbing films',
      'Metallic and metal–dielectric nanocomposites',
      'Thermal modification of metallic films',
      'Optical constants and effective dielectric functions',
      'Plasmonic nanostructures',
      'Infrared absorption and reflection',
    ],
    links: [
      { label: 'Project website', href: 'https://sites.google.com/view/metacuc' },
      { label: 'RBI project page', href: 'https://www.irb.hr/eng/Research/Projects/Metal-composites-for-ultrathin-infrared-coatings' },
      { label: 'CroRIS', href: 'https://www.croris.hr/projekti/projekt/4531' },
    ],
  },
  {
    slug: 'reptosnanodops',
    acronym: 'REPTOSNANODOPS',
    title: 'Electric Field Assisted Dissolution in Thin Optical Films — Nanostructuring, Doping, Porous Layers',
    pi: 'Vesna Janicki',
    funder: 'Croatian Science Foundation (HRZZ)',
    identifier: 'IP-2016-06-2168',
    start: '1 September 2017',
    end: '31 August 2021',
    status: 'completed',
    description: [
      'REPTOSNANODOPS investigated electric-field-assisted dissolution (EFAD) as a technique for modifying metal-containing thin-film systems. The process combines elevated temperature with an applied electric field to promote the dissolution of metallic films or nanoparticles and the migration of metal ions into dielectric materials and glass substrates.',
      'The project investigated metal doping of dielectric films, formation of porous structures, selective micro- and nanostructuring and subsequent restructuring of metal-containing systems, combining thin-film processing, optical characterisation and modelling of ionic redistribution and optical-property changes.',
    ],
    topics: [
      'Electric-field-assisted dissolution',
      'Metal-ion migration',
      'Doping of dielectric thin films',
      'Optical-property modification',
      'Formation of porous layers',
      'Patterned-electrode nanostructuring',
      'Thermal poling of glass',
      'Reverse restructuring',
      'Plasmon resonance modification',
      'Optical and compositional characterisation',
    ],
    links: [
      { label: 'Project website', href: 'https://sites.google.com/view/reptosnanodops/news' },
      { label: 'CroRIS', href: 'https://www.croris.hr/projekti/projekt/3432' },
      {
        label: 'RBI project page',
        href: 'https://www.irb.hr/eng/Divisions/Division-of-Materials-Physics/Laboratory-for-optics-and-optical-thin-films/Projects/Electric-field-assisted-dissolution-in-thin-optical-films-nanostructuring-doping-porous-layers',
      },
    ],
  },
  {
    slug: 'pamsec',
    acronym: 'PAMSEC',
    title: 'Plasmonic Alternative Materials for Solar Energy Conversion',
    pi: 'Jordi Sancho Parramon',
    funder: 'Croatian Science Foundation (HRZZ)',
    start: '1 June 2017',
    end: '31 May 2019',
    status: 'completed',
    description: [
      'PAMSEC investigated alternative plasmonic materials for improving solar energy conversion, focusing on abundant and economically accessible metals — particularly aluminium and copper — as alternatives to conventional noble-metal plasmonic materials. Their alloys with silver and gold were also investigated.',
      'Research combined electrodynamic simulations, first-principles electronic-structure calculations, thin-film fabrication and experimental optical characterisation. Scalable fabrication methods and post-deposition treatments were explored to produce nanostructured materials suitable for solar energy applications.',
    ],
    topics: [
      'Alternative plasmonic metals and alloys',
      'Electronic structure and plasmonic properties',
      'Scalable nanostructuring methods',
      'Comparison of Al, Cu, Ag and Au',
      'Combined modelling and characterisation',
      'Nanostructures for solar energy conversion',
    ],
    links: [
      {
        label: 'RBI project page',
        href: 'https://www.irb.hr/eng/Divisions/Division-of-Materials-Physics/Laboratory-for-optics-and-optical-thin-films/Projects/Plasmonic-alternative-materials-for-solar-energy-conversion',
      },
      { label: 'FULIR', href: 'https://fulir.irb.hr/5615/' },
      { label: 'Related publication', href: 'https://doi.org/10.3390/coatings9060382' },
    ],
  },
  {
    slug: 'metasurfaces-fib',
    title: 'Optical Metasurfaces Fabricated by Focused Ion Beam',
    pi: 'Jordi Sancho Parramon',
    funder: 'Bilateral scientific research collaboration, Ministry of Science, Education and Sports',
    end: '31 January 2017',
    status: 'completed',
    description: [
      'The project investigated the design and fabrication of optical metasurfaces with novel electromagnetic functionalities using thin-film materials and focused-ion-beam nanostructuring. A particular objective was the experimental investigation of concepts related to displacement-current flow in epsilon-near-zero materials.',
      'The project combined LOOTS expertise in optical thin-film fabrication and electromagnetic design with the University of Maribor’s expertise in material characterisation and focused-ion-beam nanostructuring.',
    ],
    partners: ['Laboratory for Materials, University of Maribor, Slovenia'],
    links: [
      {
        label: 'RBI project page',
        href: 'https://www.irb.hr/eng/Divisions/Division-of-Materials-Physics/Laboratory-for-optics-and-optical-thin-films/Projects/Optical-metasurfaces-fabricated-by-focused-ion-beam',
      },
    ],
  },
  {
    slug: 'efad-bicro',
    title: 'Towards Technology for Low-Cost Production of Nanostructures by Electric Field Assisted Dissolution of Conductive Thin Films',
    pi: 'Vesna Janicki',
    funder: 'Business Innovation Croatian Agency (BICRO)',
    end: 'May 2017',
    status: 'completed',
    description: [
      'The project investigated the development of cost-effective methods for producing nanostructured materials through electric-field-assisted dissolution of conductive thin films, exploring electric-field-assisted processing as an alternative to more complex and expensive nanostructuring techniques.',
    ],
    links: [],
  },
]

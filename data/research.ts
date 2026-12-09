/**
 * Research areas and selected research highlights.
 * Experimental, theoretical and computational work should stay balanced.
 */

export type ResearchArea = {
  slug: string
  title: string
  summary: string
  paragraphs: string[]
  topics: string[]
  methods?: string[]
  /** Replace with a figure from the laboratory's own publications (with publisher permission where required). */
  image: { src: string; alt: string; caption: string }
}

export const researchAreas: ResearchArea[] = [
  {
    slug: 'thin-film-materials',
    title: 'Optical thin-film materials',
    image: {
      src: '/loots-website/images/research/thin-film-materials.png',
      alt: 'Electron-micrograph-style view of a metallic island film made of irregular nanoscale silver islands',
      caption: 'Metallic island film — nanoscale morphology governs the localised plasmon response.',
    },
    summary:
      'Metallic and dielectric films, metal–dielectric nanocomposites and plasmonic materials whose optical response is tailored through composition, morphology and electronic structure.',
    paragraphs: [
      'The optical properties of materials can be tailored through control of their composition, morphology, electronic structure and nanoscale organisation.',
      'The laboratory investigates metallic and dielectric thin films, metal–dielectric nanocomposites, metallic island films and plasmonic materials with unconventional optical properties. Research includes the development of materials with controlled optical absorption, tailored dielectric functions and epsilon-near-zero behaviour.',
      'Thin-film fabrication and post-deposition modification techniques are investigated to establish relationships between material structure and optical response. Theoretical and computational methods complement experimental investigations of these material systems.',
    ],
    topics: [
      'Optical properties of thin-film materials',
      'Metal–dielectric nanocomposites',
      'Metallic island films',
      'Plasmonic materials and nanoparticles',
      'Localised surface plasmon resonances',
      'Optical properties of metals and alloys',
      'Electronic structure and dielectric functions',
      'Electric-field-assisted dissolution',
      'Thermal poling and ionic redistribution',
      'Metal-ion diffusion and dielectric doping',
      'Thermal modification of thin films',
      'Nanostructuring of metallic films',
      'Nanoporous optical materials',
      'Epsilon-near-zero materials',
      'Infrared optical materials',
      'Effective optical properties of composite materials',
    ],
  },
  {
    slug: 'coatings-structures',
    title: 'Optical coatings and electromagnetic structures',
    image: {
      src: '/loots-website/images/research/coatings-structures.png',
      alt: 'Cross-section of a multilayer interference coating with a light beam reflecting at each layer interface',
      caption: 'Multilayer interference coating — reflections at each interface shape the spectral response.',
    },
    summary:
      'Design, fabrication and characterisation of coatings and structures that control the reflection, transmission and absorption of electromagnetic radiation.',
    paragraphs: [
      'The laboratory investigates the design, fabrication and optical characterisation of coatings and electromagnetic structures that control the propagation, reflection, transmission and absorption of electromagnetic radiation.',
      'Research encompasses conventional multilayer optical coatings, ultrathin absorbing films, resonant structures and two-dimensional and three-dimensional electromagnetic structures. Particular attention is given to exploiting optical interference, material dispersion, plasmonic resonances and nanoscale electromagnetic interactions to achieve novel optical functionalities.',
      'Experimental fabrication is combined with theoretical optical design and numerical simulations.',
    ],
    topics: [
      'Optical multilayer coatings',
      'Thin-film interference',
      'Ultrathin infrared coatings',
      'Highly absorbing optical coatings',
      'Optical filters',
      'Antireflection coatings',
      'Optical mirrors',
      'Fabry–Perot resonators',
      'Optical metasurfaces',
      'Epsilon-near-zero electromagnetic structures',
      'Electromagnetic field engineering',
      'Micro- and nanostructured optical surfaces',
      'Optical sensing',
      'Solar energy harvesting',
      'Surface-enhanced Raman spectroscopy',
    ],
  },
  {
    slug: 'computational-nano-optics',
    title: 'Theoretical and computational nano-optics',
    image: {
      src: '/loots-website/images/research/computational-nano-optics.png',
      alt: 'Simulated near-field enhancement map around a plasmonic nanoparticle dimer with a hot spot in the gap',
      caption: 'Simulated near-field enhancement in a plasmonic nanoparticle dimer.',
    },
    summary:
      'First-principles, analytical and numerical investigations of how electronic structure, geometry and composition determine the electromagnetic response of nanostructures.',
    paragraphs: [
      'The laboratory conducts fundamental theoretical and computational investigations of optical phenomena in nanostructured materials, addressing the relationships between electronic structure, nanoparticle geometry, material composition and electromagnetic response.',
      'First-principles calculations are used to investigate the electronic and optical properties of metals and alloys, including the influence of alloy composition on plasmonic behaviour and hot-carrier distributions. Analytical and numerical electromagnetic methods are employed to investigate optical absorption, scattering, extinction resonances and electromagnetic field distributions in nanoparticles and nanostructured systems.',
      'The laboratory also investigates the influence of nanoparticle geometry and morphology on plasmonic transitions, light-induced heating, thermoplasmonic phenomena and light-driven nanoparticle nucleation and growth. Computational research is pursued both as independent fundamental research and in conjunction with experimental investigations.',
    ],
    topics: [
      'Theoretical plasmonics',
      'Computational nano-optics',
      'Density functional theory (DFT)',
      'First-principles electronic-structure calculations',
      'Optical properties of metallic alloys',
      'Plasmonic material design',
      'Hot-carrier generation and distributions',
      'Electromagnetic simulations',
      'Numerical electrodynamics',
      'Finite-element modelling',
      'Optical absorption, scattering and extinction',
      'Nanoparticle shape and morphology',
      'Geometrical effects in plasmonic resonances',
      'Plasmonic transitions',
      'Electromagnetic near-field distributions',
      'Thermoplasmonics',
      'Photothermal heating of nanoparticles',
      'Plasmon-assisted nanoparticle nucleation and growth',
      'Statistical physics of nanoparticle systems',
      'Optical trapping',
      'Strongly focusing optical systems',
      'Numerical modelling of metasurfaces',
    ],
    methods: [
      'Density functional theory',
      'Analytical electromagnetic models',
      'Numerical electromagnetic simulations',
      'Finite-element methods',
      'COMSOL Multiphysics',
      'MATLAB',
      'Custom numerical algorithms',
      'Optical multilayer modelling',
      'Effective-medium modelling',
    ],
  },
]

export type Highlight = {
  title: string
  kind: 'Theory & computation' | 'Experiment'
  summary: string
  publications: { title: string; doi: string }[]
  featured?: boolean
}

export const highlights: Highlight[] = [
  {
    title: 'Geometry-dependent plasmonic transitions',
    kind: 'Theory & computation',
    summary:
      'How nanoparticle geometry and morphology influence plasmonic extinction resonances, developing a theoretical framework for organising plasmonic transitions.',
    publications: [
      {
        title: 'Geometro-optical depolarization manifold as an organizing principle for plasmonic transitions',
        doi: '10.1103/718h-fn18',
      },
    ],
    featured: true,
  },
  {
    title: 'Computational design of plasmonic materials',
    kind: 'Theory & computation',
    summary:
      'First-principles calculations and theoretical modelling of how alloy composition and electronic structure influence plasmonic properties, optical absorption and hot-carrier generation.',
    publications: [
      { title: 'DFT-Based Approach Enables Deliberate Tuning of Alloy Nanostructure Plasmonic Properties', doi: '10.1021/acs.jpcc.1c05910' },
      { title: 'Hot Carrier Distribution Engineering by Alloying: Picking Elements for the Desired Purposes', doi: '10.1021/acs.jpcc.3c07135' },
      { title: 'Maximizing nanoparticle light absorption: Size, geometry, and a prospect for metal alloys', doi: '10.1063/5.0275249' },
    ],
  },
  {
    title: 'Thermoplasmonics and light-driven nanoparticle dynamics',
    kind: 'Theory & computation',
    summary:
      'Photothermal effects, nanoparticle heating, collective dynamics and the influence of optical excitation on nanoparticle systems.',
    publications: [
      { title: 'Light-Driven Self-Oscillation of Thermoplasmonic Nanocolloids', doi: '10.1002/adma.202302987' },
      { title: 'Size Effect on Photothermal Heating Ability of Gold Bipyramids', doi: '10.1002/adom.202501006' },
    ],
  },
  {
    title: 'Ultrathin infrared optical coatings',
    kind: 'Experiment',
    summary:
      'Highly absorbing metallic and metal–dielectric films for controlling infrared reflection, transmission and absorption through optical interference and material-property engineering.',
    publications: [
      { title: 'Tuning the optical properties of Ag layers in the infrared region via thermally induced ion diffusion', doi: '10.1016/j.optmat.2025.117765' },
      {
        title: 'A coating design to rule them all: asymmetric Fabry–Perot resonators with diverse optical response based on Au films with high-temperature sensitivity',
        doi: '10.1364/ol.529572',
      },
    ],
    featured: true,
  },
  {
    title: 'Electric-field-assisted nanostructuring',
    kind: 'Experiment',
    summary:
      'Electric fields and elevated temperatures used to modify metallic films, induce ionic redistribution, dope dielectric materials and produce micro- and nanostructured optical surfaces.',
    publications: [
      { title: 'Electric field-assisted dissolution of bimetal-dielectric multilayer systems', doi: '10.1016/j.jnoncrysol.2023.122739' },
      { title: 'Modelling of concentration profiles in thermally poled glasses and correlation with refractive index profiles', doi: '10.1016/j.jnoncrysol.2023.122232' },
      { title: 'Selective electric field assisted dissolution as a technique for micro and nano structuring of metal thin films', doi: '10.1063/1.5042037' },
    ],
  },
  {
    title: 'Plasmonic nanostructures for optical sensing',
    kind: 'Experiment',
    summary:
      'Metallic nanoislands, hybrid nanostructures and plasmonic resonances for optical sensing and surface-enhanced Raman spectroscopy.',
    publications: [
      { title: 'Unifying stability and plasmonic properties in hybrid nanoislands: Au–Ag synergistic effects and application in SERS', doi: '10.1016/j.snb.2023.133326' },
    ],
    featured: true,
  },
]

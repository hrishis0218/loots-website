/**
 * Laboratory members. Add a `photo` path (e.g. '/team/jordi.jpg') once the
 * image is placed in /public/team. Omit any profile link that is unknown.
 */

export type Member = {
  name: string
  position: string
  interests: string
  email?: string
  phone?: string
  photo?: string
  note?: string
  links: {
    institutional?: string
    orcid?: string
    scholar?: string
    researchgate?: string
    linkedin?: string
  }
}

export type MemberGroup = { title: string; members: Member[] }

const profile = (slug: string) =>
  `https://www.irb.hr/eng/Divisions/Division-of-Materials-Physics/Laboratory-for-optics-and-optical-thin-films/Employees/${slug}`

export const memberGroups: MemberGroup[] = [
  {
    title: 'Permanent scientific staff',
    members: [
      {
        name: 'Jordi Sancho Parramon',
        position: 'Scientific advisor (tenured)',
        interests:
          'Optical thin films, optical coatings, plasmonic materials, metal–dielectric nanocomposites, spectroscopic ellipsometry and electromagnetic modelling.',
        email: 'Jordi.Sancho.Parramon@irb.hr',
        phone: '+385 1 457 1247, ext. 1562',
        links: { institutional: profile('Jordi-Sancho-Parramon'), orcid: 'https://orcid.org/0000-0003-3284-8666' },
      },
      {
        name: 'Vesna Janicki',
        position: 'Senior scientist',
        interests:
          'Optical thin-film materials, optical coatings, metal–dielectric nanocomposites, electric-field-assisted dissolution, thermal poling, dielectric doping and nanostructuring.',
        email: 'Vesna.Janicki@irb.hr',
        phone: '+385 1 457 1247, ext. 1562',
        links: {
          institutional: profile('Vesna-Janicki'),
          orcid: 'https://orcid.org/0000-0001-5066-7688',
          researchgate: 'https://www.researchgate.net/profile/Vesna-Janicki',
        },
      },
      {
        name: 'Stefano Antonio Mezzasalma',
        position: 'Senior research associate',
        interests:
          'Statistical physics, theoretical nano-optics, plasmonic nanoparticles, thermoplasmonics, nanoparticle nucleation and growth, and soft-matter physics.',
        email: 'Stefano.Mezzasalma@irb.hr',
        phone: '+385 1 457 1394, ext. 1809',
        links: { institutional: profile('Stefano-Mezzasalma'), orcid: 'https://orcid.org/0000-0002-2968-7497' },
      },
      {
        name: 'Matej Bubaš',
        position: 'Research associate',
        interests:
          'Computational materials physics, electronic structure, plasmonic metal alloys, optical absorption in nanoparticles and hot-carrier distributions.',
        email: 'Matej.Bubas@irb.hr',
        links: {
          institutional: profile('Matej-Bubas'),
          orcid: 'https://orcid.org/0000-0002-9398-1439',
          researchgate: 'https://www.researchgate.net/profile/Matej-Bubas',
        },
      },
    ],
  },
  {
    title: 'Permanent professional staff',
    members: [
      {
        name: 'Vesna Blažek Bregović',
        position: 'Professional advisor',
        interests:
          'Optical thin-film preparation, metallic thin films, thermal modification, optical characterisation and plasmonic materials.',
        email: 'Vesna.Blazek@irb.hr',
        phone: '+385 1 457 1394, ext. 1809',
        links: { institutional: profile('Vesna-Blazek-Bregovic') },
      },
    ],
  },
  {
    title: 'Postdoctoral researchers',
    members: [
      {
        name: 'Ismail Abdelhamid Mohamed Ibrahim',
        position: 'Senior assistant',
        interests:
          'Computational nano-optics, numerical modelling of plasmonic systems and plasmon-assisted nanoparticle nucleation and growth.',
        note: 'Project: POTENTIALS',
        email: 'Ismail.Ibrahim@irb.hr',
        links: { institutional: profile('Ismail-Abdelhamid-Mohamed-Ibrahim') },
      },
    ],
  },
  {
    title: 'Doctoral researchers',
    members: [
      {
        name: 'Hrishikesh Kamble',
        position: 'Research assistant and doctoral researcher',
        interests:
          'Optical thin films, metal–dielectric nanocomposites, infrared optical materials, spectroscopic ellipsometry, thermal modification and electric-field-assisted processing of thin-film systems.',
        note: 'Doctoral study: University of Zagreb, Faculty of Science',
        email: 'hkamble@irb.hr',
        links: {
          institutional: profile('Hrishikesh-Kamble'),
          orcid: 'https://orcid.org/0009-0007-4093-9548',
          scholar: 'https://scholar.google.com/citations?user=2JO0JLcAAAAJ&hl=en',
        },
      },
      {
        name: 'Isuf Tredhaku',
        position: 'Research assistant and doctoral researcher',
        interests:
          'Theoretical and computational nano-optics, numerical modelling of plasmonic nanoparticles, optical extinction resonances and geometry-dependent plasmonic transitions.',
        email: 'Isuf.Tredhaku@irb.hr',
        links: { institutional: profile('Isuf-Tredhaku'), orcid: 'https://orcid.org/0009-0003-9782-9498' },
      },
      {
        name: 'Ivan Petranović',
        position: 'Research assistant and doctoral researcher',
        interests:
          'Computational nano-optics, electromagnetic modelling of plasmonic nanostructures, nanoparticle morphology and optical resonances.',
        email: 'ipetran@irb.hr',
        links: { institutional: profile('Ivan-Petranovic'), orcid: 'https://orcid.org/0009-0008-9623-9126' },
      },
    ],
  },
]

export const formerMembers = [
  { name: 'Petar Pervan', role: 'Former doctoral researcher' },
  { name: 'Elizabeth Hedl', role: 'Former doctoral researcher' },
  { name: 'Boris Okorn', role: 'Former postdoctoral researcher' },
  { name: 'Nirmala D’Souza', role: 'Former postdoctoral researcher' },
]

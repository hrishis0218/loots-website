/**
 * News and announcements. Add new items at the top.
 * `date` is an ISO date (YYYY-MM-DD) or omitted; `dateLabel` overrides display.
 */

export type NewsCategory =
  | 'Publication'
  | 'Achievement'
  | 'Conference'
  | 'Research visit'
  | 'New member'
  | 'Doctoral defence'
  | 'Project'
  | 'Workshop'
  | 'Laboratory'
  | 'Media'

export type NewsItem = {
  slug: string
  date?: string
  dateLabel?: string
  category: NewsCategory
  title: string
  body: string
  link?: { label: string; href: string }
}

export const news: NewsItem[] = [
  {
    slug: 'plasmonic-transitions-pra',
    date: '2026-10-16',
    category: 'Publication',
    title: 'Plasmonic transitions: linking particle shape and optical response',
    body: 'New publication in Physical Review A by Isuf Tredhaku, Ivan Petranović and collaborators. The research develops a framework connecting nanoparticle morphology with plasmonic extinction resonances.',
    link: { label: 'doi.org/10.1103/718h-fn18', href: 'https://doi.org/10.1103/718h-fn18' },
  },
  {
    slug: 'silver-layers-infrared',
    dateLabel: '2026 volume',
    category: 'Publication',
    title: 'Tuning the infrared optical response of silver layers',
    body: 'Research by Hrishikesh Kamble, Jordi Sancho-Parramon and Vesna Janicki investigates the modification of the infrared optical properties of silver layers through thermally induced ion diffusion. Published online in 2025 and assigned to the 2026 volume of Optical Materials.',
    link: { label: 'doi.org/10.1016/j.optmat.2025.117765', href: 'https://doi.org/10.1016/j.optmat.2025.117765' },
  },
  {
    slug: 'maximising-absorption',
    date: '2025-08-26',
    category: 'Publication',
    title: 'Maximising nanoparticle light absorption',
    body: 'Matej Bubaš and Jordi Sancho-Parramon published research in The Journal of Chemical Physics examining the influence of nanoparticle size, geometry and metal alloy composition on optical absorption.',
    link: { label: 'doi.org/10.1063/5.0275249', href: 'https://doi.org/10.1063/5.0275249' },
  },
  {
    slug: 'nanoislands-sensors',
    date: '2023-02-17',
    category: 'Media',
    title: 'Nanoislands for next-generation sensors',
    body: 'The Ruđer Bošković Institute reported collaborative research on hybrid metallic nanoislands for surface-enhanced Raman spectroscopy.',
    link: {
      label: 'RBI news',
      href: 'https://www.irb.hr/eng/News/Living-in-a-Nanomaterial-World-Nanoislands-for-Next-generation-Sensors',
    },
  },
]

export function formatNewsDate(item: NewsItem) {
  if (item.dateLabel) return item.dateLabel
  if (!item.date) return ''
  return new Date(item.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

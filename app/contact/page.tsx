import type { Metadata } from 'next'
import { PageHeader, Section, Tag } from '@/components/page-shell'
import { lab } from '@/data/site'

export const metadata: Metadata = { title: 'Contact' }

const expertise = [
  'Optical thin-film fabrication',
  'Optical coating design',
  'Optical characterisation',
  'Spectroscopic ellipsometry',
  'Metal–dielectric nanocomposites',
  'Optical-property engineering',
  'Electronic-structure calculations',
  'Electromagnetic modelling',
  'Computational nano-optics',
]

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact and scientific collaboration"
        intro="The laboratory welcomes scientific collaboration in optical materials, optical coatings, plasmonics, theoretical physics and computational nano-optics."
      />
      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <address className="flex flex-col gap-4 not-italic">
            <p className="leading-relaxed">
              {lab.name}
              <br />
              {lab.division}
              <br />
              {lab.institute}
              <br />
              {lab.address.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
            <dl className="grid grid-cols-[6rem_1fr] gap-y-2 text-sm">
              <dt className="text-muted-foreground">Email</dt>
              <dd>
                <a href={`mailto:${lab.email}`} className="text-primary hover:underline">
                  {lab.email}
                </a>
              </dd>
              <dt className="text-muted-foreground">Telephone</dt>
              <dd>
                <a href={`tel:${lab.phone.replace(/\s/g, '')}`} className="hover:text-primary">
                  {lab.phone}
                </a>
              </dd>
              <dt className="text-muted-foreground">RBI</dt>
              <dd>
                <a href={lab.links.official} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                  Institutional laboratory page
                </a>
              </dd>
              <dt className="text-muted-foreground">Services</dt>
              <dd>
                <a href={lab.links.services} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                  Thin-film fabrication and optical characterisation
                </a>
              </dd>
            </dl>
          </address>
          <div>
            <h2 className="mb-4 text-xl font-semibold">Expertise</h2>
            <ul className="flex flex-wrap gap-1.5">
              {expertise.map((e) => (
                <li key={e}>
                  <Tag>{e}</Tag>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  )
}

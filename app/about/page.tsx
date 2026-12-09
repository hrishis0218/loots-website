import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader, Section } from '@/components/page-shell'

export const metadata: Metadata = { title: 'About' }

const paragraphs = [
  'The laboratory’s scientific activities address the relationship between electronic structure, material composition, nanoscale morphology and electromagnetic response. Research extends from the fundamental optical properties of materials and individual nanoparticles to the development of functional thin-film coatings and complex electromagnetic structures.',
  'Experimental activities focus on the fabrication, modification and optical characterisation of metallic and dielectric thin films, metal–dielectric nanocomposites and nanostructured materials. Particular attention is given to controlling optical properties through deposition, thermal processing, electric-field-assisted treatments and nanostructuring.',
  'Theoretical and computational research investigates plasmonic phenomena, electronic and optical properties of metals and alloys, nanoparticle geometry, optical absorption and scattering, thermoplasmonic effects and electromagnetic interactions in nanostructured systems. The laboratory develops and applies analytical theories, first-principles calculations and numerical methods to understand fundamental optical phenomena and design materials and structures with targeted electromagnetic properties.',
  'Research applications include optical coatings, infrared photonics, optical sensing, solar energy conversion, metasurfaces and light-driven nanoscale processes.',
  'LOOTS collaborates with research institutions in Croatia and internationally and provides expertise in optical thin-film fabrication, optical characterisation and computational nano-optics.',
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="About the laboratory"
        intro="The Laboratory for Optics and Optical Thin Films investigates optical materials and electromagnetic structures through a combination of experimental research, theoretical physics and computational modelling."
      />
      <Section>
        <div className="grid gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-5">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="leading-relaxed text-pretty">
                {p}
              </p>
            ))}
          </div>
          <nav aria-label="About LOOTS" className="flex flex-col gap-2 self-start border-l pl-6 text-sm">
            <Link href="/research" className="text-primary hover:underline">Research areas</Link>
            <Link href="/team" className="text-primary hover:underline">Laboratory members</Link>
            <Link href="/facilities" className="text-primary hover:underline">Facilities</Link>
            <Link href="/collaborations" className="text-primary hover:underline">Collaborations and funding</Link>
          </nav>
        </div>
      </Section>
    </>
  )
}

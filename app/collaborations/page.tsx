import type { Metadata } from 'next'
import { PageHeader, Section } from '@/components/page-shell'
import { collaborations, funders } from '@/data/collaborations'

export const metadata: Metadata = { title: 'Collaborations and funding' }

export default function CollaborationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Collaborations"
        title="Collaborations and funding"
        intro="National and international scientific collaborations in optical materials, thin-film fabrication, theoretical physics, computational nano-optics and advanced material characterisation."
      />
      <Section title="Collaborating institutions">
        <ul className="grid gap-x-10 md:grid-cols-3">
          {collaborations.map((c) => (
            <li key={c.name} className="flex flex-col gap-1 border-t py-5">
              <h3 className="font-semibold leading-snug">{c.name}</h3>
              <p className="text-sm text-primary">{[c.unit, c.country].filter(Boolean).join(' · ')}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{c.description}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Research funding">
        <ul className="grid gap-x-10 md:grid-cols-3">
          {funders.map((f) => (
            <li key={f.name} className="flex flex-col gap-1 border-t py-5">
              <h3 className="font-semibold leading-snug">
                {f.href ? (
                  <a href={f.href} target="_blank" rel="noreferrer" className="hover:text-primary">
                    {f.name}
                  </a>
                ) : (
                  f.name
                )}
              </h3>
              {f.localName && <p className="text-sm text-primary">{f.localName}</p>}
              <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}

import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeader, Section, Tag } from '@/components/page-shell'
import { instrumentGroups, computationalCapabilities, software } from '@/data/facilities'

export const metadata: Metadata = { title: 'Facilities' }

export default function FacilitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Facilities"
        title="Facilities"
        intro="Experimental and computational facilities for optical thin-film fabrication, materials processing, optical and surface characterisation, theoretical investigations and numerical modelling."
      />

      {instrumentGroups.map((group) => (
        <Section key={group.title} title={group.title}>
          <ul className="grid gap-x-10 md:grid-cols-2">
            {group.items.map((item) => (
              <li key={item.name} className="flex gap-4 border-t py-5">
                {item.photo && (
                  <Image src={item.photo} alt={item.name} width={120} height={90} className="h-20 w-28 shrink-0 rounded-md object-cover" />
                )}
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold leading-snug">{item.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section
        title="Computational and theoretical capabilities"
        description="Theoretical and computational research using analytical models, first-principles calculations and numerical simulation methods."
      >
        <div className="grid gap-10 border-t pt-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {computationalCapabilities.map((c) => (
              <li key={c} className="border-b py-2 text-sm">
                {c}
              </li>
            ))}
          </ul>
          <div>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Software and tools</h3>
            <ul className="flex flex-wrap gap-1.5">
              {software.map((s) => (
                <li key={s}>
                  <Tag>{s}</Tag>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  )
}

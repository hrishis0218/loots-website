import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { HomeHero } from '@/components/home/home-hero'
import { NewsTicker } from '@/components/news-ticker'
import { ResearchOverview } from '@/components/home/research-overview'
import { HighlightsList } from '@/components/highlights-list'
import { PublicationItem } from '@/components/publication-item'
import { Section } from '@/components/page-shell'
import { highlights } from '@/data/research'
import { sortedPublications } from '@/data/publications'
import { memberGroups } from '@/data/members'
import { instrumentGroups } from '@/data/facilities'
import { projects } from '@/data/projects'

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
      {children} <ArrowRight className="size-3.5" aria-hidden="true" />
    </Link>
  )
}

export default function HomePage() {
  const memberCount = memberGroups.reduce((n, g) => n + g.members.length, 0)
  const instrumentCount = instrumentGroups.reduce((n, g) => n + g.items.length, 0)
  const active = projects.filter((p) => p.status === 'active')
  const completed = projects.filter((p) => p.status === 'completed')

  return (
    <>
      <HomeHero />
      <NewsTicker />
      <ResearchOverview />

      <Section
        id="highlights"
        title="Selected research highlights"
        action={<MoreLink href="/research#highlights">All highlights</MoreLink>}
      >
        <HighlightsList items={highlights.filter((h) => h.featured)} />
      </Section>

      <Section
        id="recent-publications"
        title="Recent publications"
        action={<MoreLink href="/publications">Publication list</MoreLink>}
      >
        <ul>
          {sortedPublications.slice(0, 5).map((p) => (
            <PublicationItem key={p.doi} pub={p} showYear />
          ))}
        </ul>
      </Section>

      <Section id="lab">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold">Members</h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              {memberCount} researchers and staff with expertise in thin-film fabrication, optical characterisation,
              theoretical physics, electronic-structure calculations and numerical electromagnetic modelling.
            </p>
            <MoreLink href="/team">Laboratory members</MoreLink>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold">Facilities</h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              {instrumentCount} instruments for deposition, thermal and electric-field-assisted processing and optical
              characterisation, together with computational capabilities for DFT and electromagnetic simulation.
            </p>
            <MoreLink href="/facilities">Instruments and computation</MoreLink>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold">Projects</h2>
            <ul className="flex flex-col gap-1.5 text-sm">
              {[...active, ...completed].slice(0, 4).map((p) => (
                <li key={p.slug} className="flex items-baseline gap-2">
                  <span
                    className={`size-1.5 shrink-0 translate-y-[-1px] rounded-full ${p.status === 'active' ? 'bg-cyan' : 'bg-border'}`}
                    aria-hidden="true"
                  />
                  <Link href={`/projects#${p.slug}`} className="hover:text-primary">
                    <span className="font-mono font-semibold">{p.acronym ?? p.title}</span>
                    <span className="text-muted-foreground"> — {p.status === 'active' ? 'current' : 'completed'}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <MoreLink href="/projects">Current and completed projects</MoreLink>
          </div>
        </div>
      </Section>
    </>
  )
}

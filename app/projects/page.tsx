import type { Metadata } from 'next'
import { PageHeader, Section } from '@/components/page-shell'
import { ProjectEntry } from '@/components/project-entry'
import { projects } from '@/data/projects'

export const metadata: Metadata = { title: 'Projects' }

export default function ProjectsPage() {
  const active = projects.filter((p) => p.status === 'active')
  const completed = projects.filter((p) => p.status === 'completed')

  return (
    <>
      <PageHeader eyebrow="Projects" title="Research projects" intro="Current and completed projects led by LOOTS researchers." />
      {active.length > 0 && (
        <Section id="current" title="Current projects">
          {active.map((p) => (
            <ProjectEntry key={p.slug} project={p} />
          ))}
        </Section>
      )}
      {completed.length > 0 && (
        <Section id="completed" title="Completed projects">
          {completed.map((p) => (
            <ProjectEntry key={p.slug} project={p} />
          ))}
        </Section>
      )}
    </>
  )
}

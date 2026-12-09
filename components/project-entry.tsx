import { ExternalLink } from 'lucide-react'
import type { Project } from '@/data/projects'
import { Tag } from '@/components/page-shell'

function duration(p: Project) {
  if (p.start && p.end) return `${p.start} – ${p.end}`
  if (p.end) return `Ended ${p.end}`
  return p.start ? `From ${p.start}` : undefined
}

export function ProjectEntry({ project }: { project: Project }) {
  const facts = [
    { label: 'Principal investigator', value: project.pi },
    { label: 'Funding', value: project.funder },
    { label: 'Identifier', value: project.identifier },
    { label: 'Duration', value: duration(project) },
  ].filter((f) => f.value)

  return (
    <article id={project.slug} className="grid scroll-mt-28 gap-6 border-t py-10 md:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          {project.acronym && <p className="font-mono text-sm font-semibold text-primary">{project.acronym}</p>}
          <h3 className="text-xl font-semibold leading-snug text-balance">{project.title}</h3>
        </div>
        {project.description.map((para) => (
          <p key={para.slice(0, 32)} className="leading-relaxed text-muted-foreground text-pretty">
            {para}
          </p>
        ))}
        {project.topics && (
          <ul className="flex flex-wrap gap-1.5" aria-label="Research topics">
            {project.topics.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
        )}
      </div>
      <dl className="flex flex-col gap-3 text-sm md:border-l md:pl-6">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-xs text-muted-foreground">{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
        {project.partners && (
          <div>
            <dt className="text-xs text-muted-foreground">Collaborating institutions</dt>
            {project.partners.map((p) => (
              <dd key={p}>{p}</dd>
            ))}
          </div>
        )}
        {project.links.length > 0 && (
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-muted-foreground">Links</dt>
            {project.links.map((l) => (
              <dd key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                  {l.label}
                  <ExternalLink className="size-3" aria-hidden="true" />
                </a>
              </dd>
            ))}
          </div>
        )}
      </dl>
    </article>
  )
}

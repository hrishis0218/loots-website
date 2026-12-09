import type { Highlight } from '@/data/research'

export function HighlightsList({ items }: { items: Highlight[] }) {
  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {items.map((h) => (
        <li key={h.title} className="flex flex-col gap-2 border-t py-6">
          <p className={`font-mono text-xs uppercase tracking-widest ${h.kind === 'Experiment' ? 'text-cyan' : 'text-violet'}`}>{h.kind}</p>
          <h3 className="text-lg font-semibold leading-snug">{h.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{h.summary}</p>
          <ul className="mt-1 flex flex-col gap-1">
            {h.publications.map((p) => (
              <li key={p.doi}>
                <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer" className="text-sm leading-snug text-primary hover:underline">
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}

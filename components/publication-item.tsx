import { ArrowUpRight } from 'lucide-react'
import type { Publication } from '@/data/publications'

export function PublicationItem({ pub, showYear = false }: { pub: Publication; showYear?: boolean }) {
  return (
    <li className="flex flex-col gap-1.5 border-t py-5 md:flex-row md:gap-8">
      {showYear && <span className="w-14 shrink-0 font-mono text-sm text-primary">{pub.year}</span>}
      <div className="flex flex-1 flex-col gap-1">
        <a
          href={`https://doi.org/${pub.doi}`}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-start gap-1 font-medium leading-snug text-pretty hover:text-primary"
        >
          {pub.title}
          <ArrowUpRight className="mt-1 size-3.5 shrink-0 opacity-40 transition-opacity group-hover:opacity-100" aria-hidden="true" />
        </a>
        <p className="text-sm leading-relaxed text-muted-foreground">{pub.authors}</p>
        <p className="text-sm">
          <em>{pub.journal}</em>
          {!showYear && <span className="text-muted-foreground"> ({pub.year})</span>}
          <span className="text-muted-foreground"> · </span>
          <span className="font-mono text-xs text-muted-foreground">doi:{pub.doi}</span>
        </p>
      </div>
    </li>
  )
}

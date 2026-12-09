'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import type { Publication } from '@/data/publications'
import { PublicationItem } from '@/components/publication-item'

export function PublicationsBrowser({ publications }: { publications: Publication[] }) {
  const [query, setQuery] = useState('')
  const [year, setYear] = useState('all')

  const years = useMemo(() => [...new Set(publications.map((p) => p.year))].sort((a, b) => b - a), [publications])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return publications.filter(
      (p) =>
        (year === 'all' || p.year === Number(year)) &&
        (!q || `${p.title} ${p.authors} ${p.journal} ${p.doi}`.toLowerCase().includes(q)),
    )
  }, [publications, query, year])

  const grouped = useMemo(() => {
    const map = new Map<number, Publication[]>()
    for (const p of filtered) map.set(p.year, [...(map.get(p.year) ?? []), p])
    return [...map.entries()].sort((a, b) => b[0] - a[0])
  }, [filtered])

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search publications</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, journal or DOI"
            className="h-10 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        <label>
          <span className="sr-only">Filter by year</span>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-40"
          >
            <option value="all">All years</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="font-mono text-xs text-muted-foreground" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'record' : 'records'}
      </p>

      {grouped.length === 0 ? (
        <p className="text-muted-foreground">No publications match your search.</p>
      ) : (
        grouped.map(([y, pubs]) => (
          <section key={y} aria-labelledby={`year-${y}`} className="grid gap-2 md:grid-cols-[6rem_1fr]">
            <h2 id={`year-${y}`} className="font-mono text-xl font-semibold text-primary md:pt-5">
              {y}
            </h2>
            <ul>
              {pubs.map((p) => (
                <PublicationItem key={p.doi} pub={p} />
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  )
}

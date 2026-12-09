import type { Metadata } from 'next'
import { ExternalLink } from 'lucide-react'
import { PageHeader, Section } from '@/components/page-shell'
import { news, formatNewsDate } from '@/data/news'

export const metadata: Metadata = { title: 'News' }

export default function NewsPage() {
  return (
    <>
      <PageHeader eyebrow="News" title="News and announcements" />
      <Section>
        <ol>
          {news.map((item) => (
            <li key={item.slug} id={item.slug} className="grid scroll-mt-28 gap-2 border-t py-8 md:grid-cols-[12rem_1fr] md:gap-8">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-sm">{formatNewsDate(item)}</span>
                <span className="text-xs uppercase tracking-widest text-violet">{item.category}</span>
              </div>
              <article className="flex flex-col gap-2">
                <h2 className="text-xl font-semibold leading-snug text-balance">{item.title}</h2>
                <p className="max-w-3xl leading-relaxed text-muted-foreground text-pretty">{item.body}</p>
                {item.link && (
                  <a href={item.link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
                    {item.link.label}
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                )}
              </article>
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}

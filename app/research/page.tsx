import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeader, Section, Tag } from '@/components/page-shell'
import { HighlightsList } from '@/components/highlights-list'
import { researchAreas, highlights } from '@/data/research'

export const metadata: Metadata = { title: 'Research' }

const accents = ['bg-cyan', 'bg-primary', 'bg-violet']

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Research areas"
        intro="Three principal areas, with experimental, theoretical and computational activities overlapping across all of them."
      />

      <nav aria-label="Research areas" className="mx-auto max-w-6xl px-6">
        <ul className="flex flex-wrap gap-2 text-sm">
          {researchAreas.map((a, i) => (
            <li key={a.slug}>
              <a href={`#${a.slug}`} className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5 hover:border-primary">
                <span className={`size-2 rounded-full ${accents[i]}`} aria-hidden="true" />
                {a.title}
              </a>
            </li>
          ))}
          <li>
            <a href="#highlights" className="inline-flex rounded-md border px-3 py-1.5 hover:border-primary">
              Research highlights
            </a>
          </li>
        </ul>
      </nav>

      {researchAreas.map((area, i) => (
        <section key={area.slug} id={area.slug} aria-labelledby={`${area.slug}-h`} className="mx-auto max-w-6xl scroll-mt-28 px-6 py-12">
          <div className="grid gap-10 border-t pt-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="flex flex-col gap-4">
              <span className={`h-1 w-12 rounded-full ${accents[i]}`} aria-hidden="true" />
              <h2 id={`${area.slug}-h`} className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">
                {area.title}
              </h2>
              {area.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="leading-relaxed text-muted-foreground text-pretty">
                  {p}
                </p>
              ))}
            </div>
            <div className="flex flex-col gap-6">
              <figure className="flex flex-col gap-2">
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg border bg-muted">
                  <Image
                    src={area.image.src}
                    alt={area.image.alt}
                    fill
                    sizes="(min-width: 768px) 440px, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="text-xs leading-relaxed text-muted-foreground">{area.image.caption}</figcaption>
              </figure>
              <div>
                <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Research topics</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {area.topics.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
              {area.methods && (
                <div>
                  <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Computational methods and tools</h3>
                  <ul className="flex flex-col gap-1 text-sm">
                    {area.methods.map((m) => (
                      <li key={m} className="border-b py-1.5">
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      <Section
        id="highlights"
        title="Selected research highlights"
        description="Experimental and computational achievements with related publications."
        className="mx-auto max-w-6xl scroll-mt-28 px-6 py-12"
      >
        <HighlightsList items={highlights} />
      </Section>
    </>
  )
}

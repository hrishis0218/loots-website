import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { researchAreas } from '@/data/research'
import { Section } from '@/components/page-shell'

const accents = ['bg-cyan', 'bg-primary', 'bg-violet']

export function ResearchOverview() {
  return (
    <Section
      id="research"
      title="Research areas"
      description="Experimental, theoretical and computational activities overlap across three principal areas."
      action={
        <Link href="/research" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
          All research <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      }
    >
      <ul className="grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-3">
        {researchAreas.map((area, i) => (
          <li key={area.slug} className="bg-background">
            <Link href={`/research#${area.slug}`} className="group flex h-full flex-col hover:bg-secondary">
              <div className="relative aspect-[16/10] overflow-hidden border-b bg-muted">
                <Image
                  src={area.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 360px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-3 p-6">
                <span className={`h-1 w-10 rounded-full ${accents[i]}`} aria-hidden="true" />
                <h3 className="text-lg font-semibold leading-snug group-hover:text-primary">{area.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{area.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}

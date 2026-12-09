import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { InterferenceCanvas } from '@/components/interference-canvas'
import { lab } from '@/data/site'

export function HomeHero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <InterferenceCanvas />
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-6 pb-40 pt-20 md:pb-56 md:pt-28">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          {lab.institute} · {lab.division}
        </p>
        <h1 id="hero-heading" className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-balance md:text-6xl">
          Welcome to the {lab.name}
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
          LOOTS conducts experimental, theoretical and computational research in optical materials, thin-film coatings,
          plasmonics and nano-optics — from electronic structure and nanoscale morphology to macroscopic optical response.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/research"
            className="inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:bg-primary"
          >
            Research areas
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/publications" className="inline-flex items-center rounded-md border bg-background px-5 py-2.5 text-sm font-medium hover:border-primary">
            Publications
          </Link>
        </div>
      </div>
    </section>
  )
}

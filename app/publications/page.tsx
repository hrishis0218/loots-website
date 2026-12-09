import type { Metadata } from 'next'
import { PageHeader, Section } from '@/components/page-shell'
import { PublicationsBrowser } from '@/components/publications-browser'
import { sortedPublications } from '@/data/publications'
import { lab } from '@/data/site'

export const metadata: Metadata = { title: 'Publications' }

export default function PublicationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Publications"
        title="Publications"
        intro={
          <>
            Selected journal publications by LOOTS members, newest first. Full texts of many records are archived in{' '}
            <a href={lab.links.fulir} target="_blank" rel="noreferrer" className="text-primary hover:underline">
              FULIR
            </a>
            , the Ruđer Bošković Institute repository.
          </>
        }
      />
      <Section>
        <PublicationsBrowser publications={sortedPublications} />
      </Section>
    </>
  )
}

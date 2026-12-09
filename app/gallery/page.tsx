import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeader, Section } from '@/components/page-shell'
import { galleryItems, type GalleryItem } from '@/data/gallery'

export const metadata: Metadata = { title: 'Gallery' }

function Media({ item }: { item: GalleryItem }) {
  if (item.type === 'youtube') {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${item.src}`}
        title={item.caption}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="aspect-video w-full rounded-md border"
      />
    )
  }
  if (item.type === 'video') {
    return <video src={item.src} controls preload="metadata" className="aspect-video w-full rounded-md border bg-secondary" />
  }
  return (
    <Image src={item.src} alt={item.alt ?? item.caption} width={800} height={600} className="aspect-[4/3] w-full rounded-md border object-cover" />
  )
}

export default function GalleryPage() {
  const categories = [...new Set(galleryItems.map((i) => i.category))]

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Gallery"
        intro="Photographs, scientific images, simulations and videos from the laboratory’s research and activities."
      />
      {categories.map((cat) => (
        <Section key={cat} title={cat}>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems
              .filter((i) => i.category === cat)
              .map((item) => (
                <li key={item.src}>
                  <figure className="flex flex-col gap-2">
                    <Media item={item} />
                    <figcaption className="text-sm leading-relaxed text-muted-foreground">{item.caption}</figcaption>
                  </figure>
                </li>
              ))}
          </ul>
        </Section>
      ))}
    </>
  )
}

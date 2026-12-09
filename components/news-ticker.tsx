import Link from 'next/link'
import { news, formatNewsDate } from '@/data/news'

export function NewsTicker() {
  const items = news.slice(0, 6)
  if (items.length === 0) return null
  const loop = [...items, ...items]

  return (
    <section aria-label="Laboratory news" className="border-y bg-secondary">
      <div className="mx-auto flex max-w-6xl items-stretch">
        <Link
          href="/news"
          className="z-10 flex shrink-0 items-center bg-masthead px-4 font-mono text-xs uppercase tracking-widest text-masthead-foreground hover:bg-primary hover:text-primary-foreground"
        >
          News
        </Link>
        <div className="group relative flex-1 overflow-hidden">
          <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
            {loop.map((item, i) => (
              <li key={`${item.slug}-${i}`} aria-hidden={i >= items.length ? true : undefined} className="flex items-center">
                <Link
                  href={`/news#${item.slug}`}
                  tabIndex={i >= items.length ? -1 : undefined}
                  className="flex items-center gap-3 whitespace-nowrap px-6 py-3 text-sm hover:text-primary"
                >
                  <span className="font-mono text-xs text-muted-foreground">{formatNewsDate(item)}</span>
                  <span className="font-medium">{item.title}</span>
                </Link>
                <span className="size-1 rounded-full bg-violet" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

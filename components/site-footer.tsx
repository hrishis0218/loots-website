import Link from 'next/link'
import { lab, mainNav, secondaryNav } from '@/data/site'

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t bg-secondary">
      <div className="spectral-line h-px" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div className="flex flex-col gap-2 text-sm">
          <p className="font-mono font-semibold">{lab.shortName}</p>
          <p className="leading-relaxed text-muted-foreground">
            {lab.name}
            <br />
            {lab.division}
            <br />
            {lab.institute}
            <br />
            {lab.address.join(', ')}
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
          {[...mainNav, ...secondaryNav].map((item) => (
            <Link key={item.href} href={item.href} className="text-muted-foreground hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2 text-sm">
          <a href={`mailto:${lab.email}`} className="text-primary hover:underline">
            {lab.email}
          </a>
          <a href={`tel:${lab.phone.replace(/\s/g, '')}`} className="text-muted-foreground hover:text-foreground">
            {lab.phone}
          </a>
          <a href={lab.links.official} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
            Laboratory page at RBI
          </a>
          <a href={lab.links.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
            Website source on GitHub
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-6 pb-8 text-xs text-muted-foreground">
        © {new Date().getFullYear()} {lab.institute}
      </div>
    </footer>
  )
}

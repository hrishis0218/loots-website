'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ExternalLink, Menu, X } from 'lucide-react'
import { lab, mainNav, secondaryNav } from '@/data/site'
import { cn } from '@/lib/utils'
import { ThemeToggle } from '@/components/theme-toggle'

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md">
      <div className="hidden border-b bg-masthead text-masthead-foreground md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-1.5 text-xs">
          <a
            href={lab.links.rbi}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 opacity-80 transition-opacity hover:opacity-100"
          >
            {lab.institute} · {lab.division}
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
          <div className="flex items-center gap-5">
            {secondaryNav.map((item) => (
              <Link key={item.href} href={item.href} className="opacity-80 transition-opacity hover:opacity-100">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <nav aria-label="Main" className="border-b">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3.5">
          <Link href="/" className="flex items-baseline gap-2.5" onClick={() => setOpen(false)}>
            <span className="font-mono text-lg font-semibold tracking-tight">{lab.shortName}</span>
            <span className="hidden text-xs text-muted-foreground sm:inline">{lab.name}</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                  className={cn(
                    'rounded-md px-2.5 py-1.5 text-sm transition-colors',
                    isActive(pathname, item.href)
                      ? 'text-primary font-medium'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-md border lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
        <div className="spectral-line h-px opacity-70" aria-hidden="true" />

        {open && (
          <ul id="mobile-nav" className="flex flex-col border-b px-6 py-3 lg:hidden">
            {[...mainNav, ...secondaryNav].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                  className={cn(
                    'block py-2 text-sm',
                    isActive(pathname, item.href) ? 'text-primary font-medium' : 'text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}

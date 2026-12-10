import type { ReactNode } from 'react'

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: ReactNode }) {
  return (
    <div className="bg-secondary">
      <div className="mx-auto max-w-6xl px-6 py-16"><p className="sr-only">{eyebrow}</p>
      <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h1>
      {intro && <div className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground text-pretty">{intro}</div>}
    </div></div>
  )
}

export function Section({
  id,
  title,
  description,
  action,
  children,
  className,
}: {
  id?: string
  title?: string
  description?: string
  action?: ReactNode
  children: ReactNode
  className?: string
}) {
  const headingId = id ? `${id}-heading` : undefined
  return (
    <section id={id} aria-labelledby={title ? headingId : undefined} className={className ?? 'mx-auto max-w-6xl px-6 py-12'}>
      {title && (
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 id={headingId} className="text-xl font-semibold tracking-tight text-balance md:text-2xl">
              {title}
            </h2>
            {description && <p className="leading-relaxed text-muted-foreground text-pretty">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-md bg-secondary px-2 py-1 text-xs leading-none text-secondary-foreground">{children}</span>
}

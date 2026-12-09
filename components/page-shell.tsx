import type { ReactNode } from 'react'

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-10 pt-16 md:pt-20">
      <p className="font-mono text-xs uppercase tracking-widest text-primary">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl">{title}</h1>
      {intro && <div className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground text-pretty">{intro}</div>}
    </div>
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
            <h2 id={headingId} className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">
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

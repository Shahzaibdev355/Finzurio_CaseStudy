import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import type { ProjectLink } from '@/config/links'
import { type Status, statusMeta } from '@/data/status'
import { cn } from '@/lib/utils'

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-5 md:px-8', className)}>{children}</div>
}

export function Eyebrow({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <p className={cn('text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground tabular-nums', className)}>
      {children}
    </p>
  )
}

export function Placeholder({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center whitespace-nowrap rounded-sm border border-dashed border-slate px-1.5 text-xs font-medium uppercase leading-5 tracking-[0.08em] text-muted-foreground',
        className,
      )}
    >
      {children}
    </span>
  )
}

const statusStyles: Record<Status, { pill: string; dot: string }> = {
  implemented: { pill: 'border-ledger text-ledger-text', dot: 'bg-ledger' },
  deployed: { pill: 'border-foreground text-foreground', dot: 'bg-foreground' },
  configured: { pill: 'border-dashed border-foreground text-foreground', dot: 'border border-foreground' },
  planned: { pill: 'border-dashed border-slate text-muted-foreground', dot: 'border border-slate' },
  unconfirmed: { pill: 'border-dashed border-slate text-muted-foreground', dot: 'border border-dashed border-slate' },
}

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const style = statusStyles[status]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-card px-2.5 py-0.5 text-xs font-medium uppercase tracking-[0.08em]',
        style.pill,
        className,
      )}
    >
      <span aria-hidden className={cn('size-1.5 rounded-full', style.dot)} />
      {statusMeta[status].label}
    </span>
  )
}

export function ProjectLinkButton({
  link,
  variant = 'outline',
  className,
}: {
  link: ProjectLink
  variant?: 'solid' | 'outline'
  className?: string
}) {
  const base =
    'inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
  const tone =
    variant === 'solid'
      ? 'border-foreground bg-foreground text-primary-foreground shadow-soft'
      : 'border-border bg-card text-foreground'

  if (!link.href) {
    return (
      <span aria-disabled="true" className={cn(base, tone, 'cursor-not-allowed', className)}>
        {link.label}
        <Placeholder
          className={variant === 'solid' ? 'border-primary-foreground/50 text-primary-foreground/80' : undefined}
        >
          {link.placeholder}
        </Placeholder>
      </span>
    )
  }

  const external = link.href.startsWith('http')
  return (
    <a
      href={link.href}
      className={cn(base, tone, variant === 'solid' ? 'hover:bg-foreground/90' : 'hover:border-slate', className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {link.label}
      <ArrowUpRight aria-hidden className="size-4" />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  )
}

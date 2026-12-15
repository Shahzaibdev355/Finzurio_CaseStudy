'use client'

import { useRef } from 'react'
import { projectLinks } from '@/config/links'
import { navigation } from '@/data/caseStudy'
import { useGsap } from '@/hooks/use-gsap'
import { gsap, MEDIA } from '@/lib/gsap'
import { Container, ProjectLinkButton } from './primitives'

export function SiteHeader() {
  const ref = useRef<HTMLElement>(null)

  useGsap(ref, (mm) => {
    mm.add(MEDIA.motion, () => {
      gsap.fromTo(
        '[data-progress]',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
        },
      )
    })
  })

  return (
    <header ref={ref} className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          <span aria-hidden className="flex size-6 items-center justify-center rounded-full border border-foreground">
            <span className="size-1.5 rounded-full bg-ledger" />
          </span>
          <span className="font-serif text-xl leading-none">Finzurio</span>
          <span className="hidden text-xs uppercase tracking-[0.14em] text-muted-foreground sm:inline">Case study</span>
        </a>
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ProjectLinkButton link={projectLinks.github} className="hidden min-h-9 px-3 text-xs lg:inline-flex" />
      </Container>
      <div aria-hidden data-progress className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-ledger" />
    </header>
  )
}

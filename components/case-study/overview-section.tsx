'use client'

import { useRef } from 'react'
import { overview } from '@/data/caseStudy'
import { useGsap } from '@/hooks/use-gsap'
import { gsap, MEDIA, REVEAL_START } from '@/lib/gsap'
import { Container } from './primitives'
import { SectionHeading } from './section-heading'

export function OverviewSection() {
  const ref = useRef<HTMLElement>(null)

  useGsap(ref, (mm) => {
    mm.add(MEDIA.motion, () => {
      gsap.from('[data-reveal]', {
        autoAlpha: 0,
        y: 24,
        stagger: 0.1,
        scrollTrigger: { trigger: '[data-reveal-group]', start: REVEAL_START, once: true },
      })
      gsap.from('[data-highlight]', {
        autoAlpha: 0,
        y: 16,
        stagger: 0.08,
        scrollTrigger: { trigger: '[data-highlights]', start: REVEAL_START, once: true },
      })
    })
  })

  return (
    <section ref={ref} id="overview" aria-labelledby="overview-title" className="border-t border-border py-24 md:py-32">
      <Container className="flex flex-col gap-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <SectionHeading id="overview-title" label={overview.label} title={overview.title} />
          <p className="self-end font-serif text-2xl leading-snug text-pretty text-foreground md:text-3xl">{overview.lead}</p>
        </div>

        <div data-reveal-group className="grid gap-10 md:grid-cols-3 md:gap-8">
          {overview.paragraphs.map((p) => (
            <article key={p.heading} data-reveal className="flex flex-col gap-3 border-t border-foreground pt-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-foreground">{p.heading}</h3>
              <p className="text-base leading-relaxed text-muted-foreground">{p.body}</p>
            </article>
          ))}
        </div>

        <ul data-highlights className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {overview.highlights.map((h) => (
            <li key={h.term} data-highlight className="flex flex-col gap-2 bg-card p-6">
              <span aria-hidden className="size-2 rounded-full bg-ledger" />
              <p className="font-medium text-foreground">{h.term}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{h.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

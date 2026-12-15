'use client'

import { useRef } from 'react'
import { engineering } from '@/data/caseStudy'
import { engineeringHighlights } from '@/data/engineering'
import { useGsap } from '@/hooks/use-gsap'
import { gsap, MEDIA, REVEAL_START } from '@/lib/gsap'
import { Container, StatusBadge } from './primitives'
import { SectionHeading } from './section-heading'

export function EngineeringSection() {
  const ref = useRef<HTMLElement>(null)

  useGsap(ref, (mm) => {
    mm.add(MEDIA.motion, () => {
      gsap.from('[data-eng-card]', {
        autoAlpha: 0,
        y: 24,
        stagger: { each: 0.06, grid: 'auto' },
        scrollTrigger: { trigger: '[data-eng-grid]', start: REVEAL_START, once: true },
      })
    })
  })

  return (
    <section
      ref={ref}
      id="engineering"
      aria-labelledby="engineering-title"
      className="border-t border-border bg-card py-24 md:py-32"
    >
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="engineering-title"
          label={engineering.label}
          title={engineering.title}
          intro={engineering.intro}
        />

        <ul data-eng-grid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {engineeringHighlights.map((item) => (
            <li
              key={item.title}
              data-eng-card
              className="flex flex-col gap-4 rounded-lg border border-border bg-background p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-slate"
            >
              <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">{item.area}</p>
              <h3 className="font-serif text-2xl leading-tight text-balance text-foreground">{item.title}</h3>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              <StatusBadge status={item.status} className="self-start" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
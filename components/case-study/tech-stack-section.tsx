'use client'

import { useRef } from 'react'
import { technologyStack, techStackSection } from '@/data/technologyStack'
import { useGsap } from '@/hooks/use-gsap'
import { gsap, MEDIA, REVEAL_START } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { Container, Placeholder } from './primitives'
import { SectionHeading } from './section-heading'

export function TechStackSection() {
  const ref = useRef<HTMLElement>(null)

  useGsap(ref, (mm) => {
    mm.add(MEDIA.motion, () => {
      gsap.from('[data-stack-row]', {
        autoAlpha: 0,
        y: 12,
        stagger: 0.06,
        scrollTrigger: { trigger: '[data-stack]', start: REVEAL_START, once: true },
      })
    })
  })

  return (
    <section ref={ref} aria-labelledby="stack-title" className="border-t border-border bg-card py-24 md:py-32">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-16">
        <SectionHeading id="stack-title" label={techStackSection.label} title={techStackSection.title} className="lg:sticky lg:top-28 lg:self-start" />
        <dl data-stack className="flex flex-col">
          {technologyStack.map((group) => (
            <div
              key={group.category}
              data-stack-row
              className="grid gap-3 border-t border-border py-5 first:border-t-foreground sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6"
            >
              <dt className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground sm:pt-1.5">{group.category}</dt>
              <dd className="flex flex-wrap gap-2">
                {group.items.map((item) =>
                  item.placeholder ? (
                    <span key={item.name} className="inline-flex items-center gap-2 rounded-md border border-dashed border-slate px-3 py-1.5 text-sm text-muted-foreground">
                      {item.name}
                      <Placeholder>TBD</Placeholder>
                    </span>
                  ) : (
                    <span
                      key={item.name}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5 text-sm text-foreground',
                      )}
                    >
                      {item.name}
                      {item.note && <span className="text-xs text-muted-foreground">({item.note})</span>}
                    </span>
                  ),
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}

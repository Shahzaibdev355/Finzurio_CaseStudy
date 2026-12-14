'use client'

import { useRef } from 'react'
import { challenges, challengesSection } from '@/data/challenges'
import { useGsap } from '@/hooks/use-gsap'
import { gsap, MEDIA } from '@/lib/gsap'
import { Container, Eyebrow, Placeholder } from './primitives'
import { SectionHeading } from './section-heading'

function Field({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Eyebrow>{label}</Eyebrow>
      {value ? (
        <p className="text-sm leading-relaxed text-foreground">{value}</p>
      ) : (
        <Placeholder className="self-start">To document</Placeholder>
      )}
    </div>
  )
}

export function ChallengesSection() {
  const ref = useRef<HTMLElement>(null)

  useGsap(ref, (mm, root) => {
    mm.add(MEDIA.motion, () => {
      root.querySelectorAll('[data-challenge]').forEach((row) => {
        gsap.from(row, { autoAlpha: 0, y: 20, scrollTrigger: { trigger: row, start: 'top 88%', once: true } })
        gsap.from(row.querySelector('[data-challenge-rule]'), {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: row, start: 'top 88%', once: true },
        })
      })
    })
  })

  return (
    <section ref={ref} aria-labelledby="challenges-title" className="border-t border-border bg-card py-24 md:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading id="challenges-title" label={challengesSection.label} title={challengesSection.title} intro={challengesSection.intro} />

        <ol className="flex flex-col">
          {challenges.map((c, i) => (
            <li key={c.title} data-challenge className="relative grid gap-5 py-8 md:grid-cols-[3rem_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
              <span aria-hidden data-challenge-rule className="absolute inset-x-0 top-0 h-px bg-border" />
              <span className="text-sm font-medium tabular-nums text-muted-foreground">
                <span className="sr-only">Challenge </span>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-2xl leading-tight text-foreground">{c.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.problem}</p>
              </div>
              <Field label="Approach" value={c.approach} />
              <Field label="Outcome" value={c.outcome} />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

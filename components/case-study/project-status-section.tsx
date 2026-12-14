'use client'

import { useRef } from 'react'
import { deployments, knownLimitations, projectStatusSection, remainingImprovements, workingCapabilities } from '@/data/projectStatus'
import { useGsap } from '@/hooks/use-gsap'
import { gsap, MEDIA, REVEAL_START } from '@/lib/gsap'
import { Container, Eyebrow, Placeholder, StatusBadge } from './primitives'
import { SectionHeading } from './section-heading'

function ListPanel({ title, items, empty }: { title: string; items: string[]; empty: string }) {
  return (
    <div data-status-panel className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6">
      <Eyebrow>{title}</Eyebrow>
      {items.length === 0 ? (
        <div className="flex flex-col items-start gap-2">
          <Placeholder>To document</Placeholder>
          <p className="text-sm leading-relaxed text-muted-foreground">{empty}</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-ledger" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function ProjectStatusSection() {
  const ref = useRef<HTMLElement>(null)

  useGsap(ref, (mm) => {
    mm.add(MEDIA.motion, () => {
      gsap.from('[data-status-panel]', {
        autoAlpha: 0,
        y: 20,
        stagger: 0.08,
        scrollTrigger: { trigger: '[data-status-grid]', start: REVEAL_START, once: true },
      })
    })
  })

  return (
    <section ref={ref} aria-labelledby="status-title" className="border-t border-border py-24 md:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading id="status-title" label={projectStatusSection.label} title={projectStatusSection.title} intro={projectStatusSection.intro} />

        <div data-status-grid className="grid gap-4 lg:grid-cols-2">
          <div data-status-panel className="flex flex-col rounded-lg border border-border bg-card lg:row-span-2">
            <div className="border-b border-border p-6">
              <Eyebrow>Deployment</Eyebrow>
            </div>
            <ul className="flex flex-col divide-y divide-border">
              {deployments.map((d) => (
                <li key={d.component} className="flex flex-col gap-2 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-medium text-foreground">{d.component}</span>
                    <StatusBadge status={d.status} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Evidence: {d.evidence ?? <Placeholder>To confirm</Placeholder>}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <ListPanel title="Working capabilities" items={workingCapabilities} empty="" />
          <div className="grid gap-4 sm:grid-cols-2">
            <ListPanel title="Known limitations" items={knownLimitations} empty="Current limitations will be listed from project notes." />
            <ListPanel title="Remaining improvements" items={remainingImprovements} empty="Planned next steps will be listed from project notes." />
          </div>
        </div>
      </Container>
    </section>
  )
}

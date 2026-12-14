'use client'

import { useRef } from 'react'
import { projectLinks } from '@/config/links'
import { closing } from '@/data/caseStudy'
import { useGsap } from '@/hooks/use-gsap'
import { gsap, MEDIA, REVEAL_START } from '@/lib/gsap'
import { EngravedSphere } from './engraved-sphere'
import { Container, ProjectLinkButton } from './primitives'
import { SectionHeading } from './section-heading'

export function ClosingSection() {
  const ref = useRef<HTMLElement>(null)

  useGsap(ref, (mm, root) => {
    mm.add(MEDIA.motion, () => {
      gsap.from('[data-closing-fade]', {
        autoAlpha: 0,
        y: 16,
        stagger: 0.1,
        scrollTrigger: { trigger: root, start: REVEAL_START, once: true },
      })
      gsap.from('[data-closing-sphere] [data-sphere-meridians] ellipse, [data-closing-sphere] [data-sphere-parallels] ellipse', {
        drawSVG: '50% 50%',
        duration: 1.4,
        stagger: 0.04,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: root, start: REVEAL_START, once: true },
      })
      gsap.to('[data-closing-sphere] [data-sphere-rosette]', {
        rotation: -360,
        transformOrigin: '50% 50%',
        duration: 240,
        repeat: -1,
        ease: 'none',
      })
    })
  })

  return (
    <section ref={ref} aria-labelledby="closing-title" className="relative overflow-hidden border-t border-border py-24 md:py-32">
      <div aria-hidden className="bg-ledger-rules pointer-events-none absolute inset-0 opacity-50" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-8">
          <SectionHeading id="closing-title" label={closing.label} title={closing.title} titleClassName="lg:text-7xl" />
          <p data-closing-fade className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {closing.statement}
          </p>
          <div data-closing-fade className="flex flex-wrap gap-3">
            <ProjectLinkButton link={projectLinks.liveDemo} variant="solid" />
            <ProjectLinkButton link={projectLinks.github} />
            <ProjectLinkButton link={projectLinks.contact} />
          </div>
        </div>
        <div data-closing-sphere className="mx-auto aspect-square w-full max-w-xs lg:max-w-sm">
          <EngravedSphere idPrefix="closing" showOrbit={false} />
        </div>
      </Container>
    </section>
  )
}

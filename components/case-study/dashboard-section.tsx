'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { type DashboardImage, dashboardImages, dashboardSection } from '@/data/dashboardImages'
import { useGsap } from '@/hooks/use-gsap'
import { gsap, MEDIA, REVEAL_START } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { Container, Placeholder } from './primitives'
import { SectionHeading } from './section-heading'

function ScreenFrame({ image, className }: { image: DashboardImage; className?: string }) {
  return (
    <figure data-screen className={cn('flex flex-col gap-3', className)}>
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-frame">
        <div className="flex h-9 items-center gap-1.5 border-b border-border px-4">
          <span aria-hidden className="size-2 rounded-full bg-border" />
          <span aria-hidden className="size-2 rounded-full bg-border" />
          <span aria-hidden className="size-2 rounded-full bg-border" />
          <span className="ml-3 truncate text-xs text-muted-foreground">FinPilot · {image.title}</span>
        </div>
        <div className="relative" style={{ aspectRatio: `${image.width} / ${image.height}` }}>
          {image.src ? (
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-top" />
          ) : (
            <div
              role="img"
              aria-label={`Placeholder for ${image.alt} screenshot`}
              className="bg-engraving-grid flex h-full w-full flex-col items-center justify-center gap-3 bg-background p-6 text-center"
            >
              <Placeholder>Screenshot pending</Placeholder>
              <code className="rounded-sm bg-card px-2 py-1 text-xs text-muted-foreground">public{image.expectedPath}</code>
            </div>
          )}
        </div>
      </div>
      <figcaption className="flex flex-col gap-0.5">
        <span className="text-sm font-medium text-foreground">{image.title}</span>
        <span className="text-sm text-muted-foreground">{image.caption}</span>
      </figcaption>
    </figure>
  )
}

export function DashboardSection() {
  const ref = useRef<HTMLElement>(null)
  const [main, ...rest] = dashboardImages

  useGsap(ref, (mm) => {
    mm.add(MEDIA.motion, () => {
      gsap.from('[data-screen]', {
        autoAlpha: 0,
        y: 40,
        stagger: 0.12,
        duration: 1,
        scrollTrigger: { trigger: '[data-screens]', start: REVEAL_START, once: true },
      })
    })
    mm.add(MEDIA.desktopMotion, () => {
      gsap.to('[data-screen-side]', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: '[data-screens]', start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
  })

  return (
    <section style={{border: '' }}ref={ref} aria-labelledby="dashboard-title" className="overflow-hidden border-t border-border py-24 md:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading id="dashboard-title" label={dashboardSection.label} title={dashboardSection.title} intro={dashboardSection.intro} />
        <div data-screens className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-8">
          <ScreenFrame image={main} />
          <div data-screen-side className="flex flex-col gap-10 lg:pt-16">
            {rest.map((img) => (
              <ScreenFrame key={img.id} image={img} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

'use client'

import { useRef } from 'react'
import { projectLinks } from '@/config/links'
import { hero } from '@/data/caseStudy'
import { useGsap } from '@/hooks/use-gsap'
import { gsap, MEDIA } from '@/lib/gsap'
import { EngravedSphere } from './engraved-sphere'
import { Container, Eyebrow, ProjectLinkButton } from './primitives'

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)

  useGsap(ref, (mm, root) => {
    mm.add(MEDIA.motion, () => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from('[data-hero-line]', { yPercent: 110, duration: 1.1, stagger: 0.12 })
        .from('[data-hero-fade]', { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.08 }, 0.35)
        .from('[data-sphere-outline]', { drawSVG: 0, duration: 1.6, ease: 'power2.inOut' }, 0.1)
        .from('[data-sphere-meridians] ellipse', { drawSVG: '50% 50%', duration: 1.4, stagger: 0.05, ease: 'power2.inOut' }, 0.3)
        .from('[data-sphere-parallels] ellipse', { drawSVG: '50% 50%', duration: 1.2, stagger: 0.05, ease: 'power2.inOut' }, 0.5)
        .from('[data-sphere-rosette]', { autoAlpha: 0, scale: 0.94, transformOrigin: '50% 50%', duration: 1.6 }, 0.6)
        .from('[data-sphere-orbit], [data-sphere-orbit-front] path', { autoAlpha: 0, duration: 1 }, 1)
        .from('[data-sphere-node]', { scale: 0, transformOrigin: '50% 50%', duration: 0.6, stagger: 0.1, ease: 'back.out(2)' }, 1.2)

      gsap.to('[data-sphere-rosette]', { rotation: 360, transformOrigin: '50% 50%', duration: 240, repeat: -1, ease: 'none' })

      gsap.to('[data-hero-art]', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      })
    })

    mm.add(MEDIA.finePointer, () => {
      const art = root.querySelector('[data-hero-tilt]')
      if (!art) return
      const xTo = gsap.quickTo(art, 'x', { duration: 1.2, ease: 'power3.out' })
      const yTo = gsap.quickTo(art, 'y', { duration: 1.2, ease: 'power3.out' })
      const onMove = (e: PointerEvent) => {
        xTo((e.clientX / window.innerWidth - 0.5) * 18)
        yTo((e.clientY / window.innerHeight - 0.5) * 18)
      }
      window.addEventListener('pointermove', onMove)
      return () => window.removeEventListener('pointermove', onMove)
    })
  })

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="bg-ledger-rules pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative grid items-center gap-12 py-16 md:py-24 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.15fr_1fr] lg:py-20">
        <div className="flex flex-col gap-8">
          <div data-hero-fade className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <span aria-hidden className="h-px w-8 bg-slate" />
            <Eyebrow>{hero.stack}</Eyebrow>
          </div>

          <h1
            id="hero-title"
            className="font-serif text-5xl leading-[1.02] tracking-tight text-balance text-foreground sm:text-6xl lg:text-7xl"
          >
            {hero.titleLines.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span data-hero-line className="block">
                  {line === hero.emphasis ? <em className="italic">{line}</em> : line}
                </span>
              </span>
            ))}
          </h1>

          <div data-hero-fade className="flex max-w-xl flex-col gap-3">
            <p className="text-lg leading-relaxed text-pretty text-foreground">{hero.description}</p>
            <p className="text-base leading-relaxed text-pretty text-muted-foreground">{hero.detail}</p>
          </div>

          <div data-hero-fade className="flex flex-wrap gap-3">
            <ProjectLinkButton link={projectLinks.liveDemo} variant="solid" />
            <ProjectLinkButton link={projectLinks.github} />
          </div>

          <dl
            data-hero-fade
            className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-6 sm:flex sm:flex-wrap sm:gap-x-10"
          >
            {hero.meta.map((item) => (
              <div key={item.term} className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  {item.term}
                </dt>
                <dd className="whitespace-nowrap text-sm font-medium text-foreground">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-hero-art className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div data-hero-tilt className="aspect-square w-full">
            <EngravedSphere idPrefix="hero" />
          </div>
          <p data-hero-fade className="mt-2 text-center text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Supervisor at the core · five specialists in orbit
          </p>
        </div>
      </Container>
    </section>
  )
}

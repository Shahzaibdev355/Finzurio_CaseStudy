'use client'

import { useRef } from 'react'
import { useGsap } from '@/hooks/use-gsap'
import { gsap, MEDIA, REVEAL_START } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { Eyebrow } from './primitives'

type SectionHeadingProps = {
  id: string
  label: string
  title: string
  intro?: string
  className?: string
  titleClassName?: string
}

/** Serif heading whose words rise out of a mask once, as the heading enters view */
export function SectionHeading({ id, label, title, intro, className, titleClassName }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGsap(ref, (mm, root) => {
    mm.add(MEDIA.motion, () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: REVEAL_START, once: true } })
      tl.from('[data-heading-word]', { yPercent: 110, duration: 1, stagger: 0.035, ease: 'power4.out' }).from(
        '[data-heading-fade]',
        { autoAlpha: 0, y: 12, duration: 0.8, stagger: 0.08 },
        0.15,
      )
    })
  })

  const words = title.split(' ')

  return (
    <div ref={ref} className={cn('flex max-w-3xl flex-col gap-5', className)}>
      <div data-heading-fade>
        <Eyebrow>{label}</Eyebrow>
      </div>
      <h2
        id={id}
        className={cn(
          'font-serif text-4xl leading-[1.05] tracking-tight text-balance text-foreground md:text-5xl lg:text-6xl',
          titleClassName,
        )}
      >
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-top">
            <span data-heading-word className="inline-block">
              {word}
            </span>
            {i < words.length - 1 && '\u00A0'}
          </span>
        ))}
      </h2>
      {intro && (
        <p data-heading-fade className="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
          {intro}
        </p>
      )}
    </div>
  )
}

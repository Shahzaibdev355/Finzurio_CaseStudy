import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin)
  gsap.defaults({ ease: 'power3.out', duration: 0.85 })
}

export const MEDIA = {
  motion: '(prefers-reduced-motion: no-preference)',
  desktopMotion: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  /* Pinned storytelling needs room: wide and tall screens, motion allowed */
  story: '(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)',
  finePointer: '(pointer: fine) and (prefers-reduced-motion: no-preference)',
} as const

export const REVEAL_START = 'top 82%'

export { gsap, ScrollTrigger }

'use client'

import { type DependencyList, type RefObject, useEffect, useLayoutEffect } from 'react'
import { gsap } from '@/lib/gsap'

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

/**
 * Runs GSAP setup inside a matchMedia instance scoped to `scope`.
 * Selector strings resolve inside the scope, and every tween, timeline and
 * ScrollTrigger created in `setup` is reverted on unmount or dependency change.
 */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  setup: (mm: gsap.MatchMedia, root: HTMLElement) => void,
  deps: DependencyList = [],
) {
  useIsomorphicLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const mm = gsap.matchMedia(root)
    setup(mm, root)
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

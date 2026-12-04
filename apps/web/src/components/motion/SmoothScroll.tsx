'use client'

import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'

/**
 * Motion spec: smooth scroll with Lenis — off on touch devices and for prefers-reduced-motion.
 * Anchor links (#consultation, #system) glide too, stopping below the sticky header.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const touch = window.matchMedia('(pointer: coarse)').matches
    if (reduce || touch) return

    const header = document.querySelector('header')
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      anchors: { offset: -(header?.getBoundingClientRect().height ?? 96) },
    })
    return () => lenis.destroy()
  }, [])

  return null
}

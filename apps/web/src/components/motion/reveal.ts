import type { CSSProperties } from 'react'

/** Stagger index for children of a revealed list (capped at 6 items, as in the motion spec). */
export const revealDelay = (i: number) => ({ '--reveal-i': Math.min(i, 5) }) as CSSProperties

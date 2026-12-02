import { Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'

// Self-hosted at build time by next/font — no layout shift, no third-party request.
export const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  // Variable font with the optical-size axis, so large headings use the display cut, as in Figma.
  axes: ['opsz'],
  variable: '--font-bricolage',
  display: 'swap',
})
export const geist = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-geist',
  display: 'swap',
})
export const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
  display: 'swap',
})
export const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-instrument-serif',
  display: 'swap',
})

/** CSS variables for all site fonts — put on <html>. */
export const fontVariables = `${bricolage.variable} ${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`

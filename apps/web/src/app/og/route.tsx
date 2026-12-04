import { ImageResponse } from 'next/og'

/**
 * Share card for Open Graph / Twitter (1200×630): dark brand card with the logo mark, a kicker and the page title
 * (SEO playbook §7 — never a stock photo alone). Inputs are clipped so the URL can't be used to render arbitrary
 * long text. Cached by the CDN; the same query always returns the same image.
 */
export function GET(request: Request) {
  const params = new URL(request.url).searchParams
  const title = (params.get('title') ?? 'growthpilot.ai').slice(0, 120)
  const kicker = (params.get('kicker') ?? '').slice(0, 60)
  const size = title.length > 70 ? 56 : title.length > 40 ? 68 : 80
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0D0F0C',
          color: '#F3F0E8',
          padding: '72px 80px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: '#D4FF3F',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ width: 19, height: 19, borderRadius: 999, background: '#0D0F0C' }} />
          </div>
          <div style={{ display: 'flex', fontSize: 36, fontWeight: 600, letterSpacing: -1 }}>
            growthpilot<span style={{ color: '#D4FF3F', fontStyle: 'italic' }}>.ai</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {kicker ? (
            <div style={{ display: 'flex', fontSize: 26, color: '#D4FF3F', textTransform: 'uppercase', letterSpacing: 2 }}>
              {kicker}
            </div>
          ) : null}
          <div style={{ display: 'flex', fontSize: size, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>
            {title}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 24, color: '#AEABA1' }}>Build · Grow · Automate · Scale — one senior team</div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}

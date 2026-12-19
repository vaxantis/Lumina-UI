import * as React from 'react'

/** The Lumina mark: an accent tile with a switch thumb, switched on. */
export function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="7" fill="var(--lumina-color-primary)" />
      <rect x="4" y="7.5" width="16" height="9" rx="4.5" fill="#fff" fillOpacity="0.28" />
      <circle cx="15.5" cy="12" r="3.25" fill="#fff" />
    </svg>
  )
}

export function Logo() {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontWeight: 700,
        fontSize: '1.0625rem',
        letterSpacing: '-0.035em',
        whiteSpace: 'nowrap',
        color: 'var(--lumina-color-foreground)',
      }}
    >
      <LogoMark />
      <span>Lumina UI</span>
    </span>
  )
}

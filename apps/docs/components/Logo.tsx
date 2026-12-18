import * as React from 'react'

/** The Lumina mark: an ink tile with one lit pixel. */
export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="var(--lumina-color-foreground)" />
      <rect x="13" y="5" width="6" height="6" rx="1.5" fill="var(--lumina-color-lumen)" />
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
        fontWeight: 600,
        fontSize: '1rem',
        letterSpacing: '-0.02em',
        color: 'var(--lumina-color-foreground)',
      }}
    >
      <LogoMark />
      <span>
        Lumina
        <span
          style={{
            marginLeft: '0.3rem',
            fontFamily: 'var(--lumina-font-mono)',
            fontSize: '0.6875rem',
            fontWeight: 500,
            letterSpacing: '0.04em',
            color: 'var(--lumina-color-foreground-muted)',
          }}
        >
          UI
        </span>
      </span>
    </span>
  )
}

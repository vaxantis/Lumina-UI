import * as React from 'react'
import s from '../../styles/landing.module.css'

const colors = [
  { token: 'background', note: 'Paper / carbon' },
  { token: 'surface', note: 'Cards, fields' },
  { token: 'surface-sunken', note: 'Tracks, wells' },
  { token: 'border', note: 'Hairlines' },
  { token: 'border-strong', note: 'Control edges · 3:1' },
  { token: 'foreground-muted', note: 'Secondary text · 4.5:1' },
  { token: 'foreground', note: 'Ink' },
  { token: 'lumen', note: 'State — on, selected, focus' },
  { token: 'success', note: 'Status' },
  { token: 'warning', note: 'Status' },
  { token: 'destructive', note: 'Status · irreversible' },
  { token: 'overlay', note: 'Behind dialogs' },
]

const radii = ['sm', 'md', 'lg', 'xl', '2xl']
const shadows = ['xs', 'sm', 'md', 'lg', 'xl']

/** Live swatches: values are read back from the cascade, so they change with the theme. */
export function Tokens({ theme }: { theme: string }) {
  const [values, setValues] = React.useState<Record<string, string>>({})

  React.useEffect(() => {
    const styles = getComputedStyle(document.documentElement)
    const next: Record<string, string> = {}
    for (const { token } of colors) {
      next[token] = styles.getPropertyValue(`--lumina-color-${token}`).trim()
    }
    setValues(next)
  }, [theme])

  return (
    <>
      <div className={s.swatches}>
        {colors.map(({ token, note }) => (
          <div key={token} className={s.swatch}>
            <div
              className={s.swatchChip}
              style={{ background: `var(--lumina-color-${token})` }}
              aria-hidden="true"
            />
            <b>--lumina-color-{token}</b>
            <span>{values[token] || ' '}</span>
            <span>{note}</span>
          </div>
        ))}
      </div>

      <div className={s.scales}>
        <div className={s.scale}>
          <span className={s.eyebrow}>Radius</span>
          <div className={s.scaleRow}>
            {radii.map(r => (
              <div key={r} className={s.scaleItem}>
                <div className={s.radiusBox} style={{ borderTopLeftRadius: `var(--lumina-radius-${r})` }} />
                {r}
              </div>
            ))}
          </div>
        </div>
        <div className={s.scale}>
          <span className={s.eyebrow}>Elevation</span>
          <div className={s.scaleRow}>
            {shadows.map(sh => (
              <div key={sh} className={s.scaleItem}>
                <div className={s.shadowBox} style={{ boxShadow: `var(--lumina-shadow-${sh})` }} />
                {sh}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

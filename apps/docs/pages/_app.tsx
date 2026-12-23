import * as React from 'react'
import type { AppProps } from 'next/app'
import { useRouter } from 'next/router'
import { Inter, JetBrains_Mono } from 'next/font/google'
// Order matters: Nextra's theme first, so the site overrides in site.css win
// in production builds too (dev and prod otherwise order these differently).
import 'nextra-theme-docs/style.css'
import '@lumina-ui/react/styles'
import '../styles/site.css'

const sans = Inter({ subsets: ['latin'], display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], display: 'swap' })

/**
 * Nextra's theme switch (next-themes) toggles a `dark` class on <html>.
 * Mirror it onto `data-theme` so Lumina's tokens follow the docs toggle too.
 */
function useNextraThemeBridge() {
  React.useEffect(() => {
    const root = document.documentElement
    const sync = () => {
      const isDark = root.classList.contains('dark')
      const isLight = root.classList.contains('light')
      if (!isDark && !isLight) return
      const next = isDark ? 'dark' : 'light'
      if (root.dataset.theme !== next) root.dataset.theme = next
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])
}

/**
 * A code block wider than the column scrolls sideways. Make those focusable so
 * keyboard users can scroll them too (WCAG 2.1.1).
 */
function useScrollableCodeBlocks() {
  const router = useRouter()
  React.useEffect(() => {
    let frame = 0
    const mark = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        document.querySelectorAll<HTMLElement>('.nextra-code-block pre').forEach(pre => {
          if (pre.scrollWidth > pre.clientWidth + 1) pre.tabIndex = 0
          else pre.removeAttribute('tabindex')
        })
      })
    }
    mark()
    router.events.on('routeChangeComplete', mark)
    window.addEventListener('resize', mark)
    return () => {
      cancelAnimationFrame(frame)
      router.events.off('routeChangeComplete', mark)
      window.removeEventListener('resize', mark)
    }
  }, [router.events])
}

export default function App({ Component, pageProps }: AppProps) {
  useNextraThemeBridge()
  useScrollableCodeBlocks()

  return (
    <>
      <style jsx global>{`
        :root {
          --font-sans: ${sans.style.fontFamily};
          --font-mono: ${mono.style.fontFamily};
          --lumina-font-sans: var(--font-sans);
          --lumina-font-mono: var(--font-mono);
        }
      `}</style>
      <Component {...pageProps} />
    </>
  )
}

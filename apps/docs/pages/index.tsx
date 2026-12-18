import * as React from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { Button, Switch, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@lumina-ui/react'
import { Logo } from '../components/Logo'
import { HeroPanel } from '../components/landing/HeroPanel'
import { Specimens } from '../components/landing/Specimens'
import { Tokens } from '../components/landing/Tokens'
import { ArrowRightIcon, CheckIcon, CopyIcon, GitHubIcon, MoonIcon, SunIcon } from '../components/landing/icons'
import { useSiteTheme } from '../lib/theme'
import s from '../styles/landing.module.css'

const REPO = 'https://github.com/vaxantis/Lumina-UI'
const INSTALL = 'pnpm add @lumina-ui/react framer-motion'

function CopyInstall() {
  const [copied, setCopied] = React.useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(INSTALL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard can be blocked; the command stays selectable */
    }
  }

  return (
    <div className={s.install}>
      <code>
        <span>$ </span>
        {INSTALL}
      </code>
      <Tooltip open={copied ? true : undefined}>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="sm" onClick={copy} aria-label="Copy install command">
            {copied ? <CheckIcon /> : <CopyIcon />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{copied ? 'Copied' : 'Copy'}</TooltipContent>
      </Tooltip>
    </div>
  )
}

export default function Home() {
  const { theme, setTheme } = useSiteTheme()
  const dark = theme === 'dark'

  return (
    <TooltipProvider delayDuration={250}>
      <Head>
        <title>Lumina UI — Quiet React components, lit with intent</title>
        <meta
          name="description"
          content="An accessible React component library drawn in ink and lit by a single accent. Radix primitives, Framer Motion, CSS tokens and a CLI."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>

      <div className={s.page}>
        <a href="#main" className={s.skip}>
          Skip to content
        </a>

        <header className={s.nav}>
          <div className={`${s.container} ${s.navInner}`}>
            <Link href="/" className={s.logoLink} aria-label="Lumina UI home">
              <Logo />
            </Link>
            <nav className={s.navLinks} aria-label="Primary">
              <a className={s.navLink} href="#components">Components</a>
              <a className={s.navLink} href="#tokens">Tokens</a>
              <Link className={s.navLink} href="/docs/getting-started">Docs</Link>
              <Link className={s.navLink} href="/docs/theming">Theming</Link>
            </nav>
            <div className={s.navActions}>
              <label className={s.themeToggle}>
                <SunIcon />
                <Switch
                  checked={dark}
                  onCheckedChange={v => setTheme(v ? 'dark' : 'light')}
                  aria-label="Dark theme"
                />
                <MoonIcon />
              </label>
              <a className={s.iconLink} href={REPO} aria-label="Lumina UI on GitHub">
                <GitHubIcon />
              </a>
              <Button asChild size="sm">
                <Link href="/docs/getting-started">Get started</Link>
              </Button>
            </div>
          </div>
        </header>

        <main id="main">
          {/* ── Hero ───────────────────────────────── */}
          <section className={s.hero}>
            <div className={`${s.container} ${s.heroGrid}`}>
              <div>
                <span className={s.eyebrow}>
                  <span className={s.lampDot} />
                  React 18 · Radix · Framer Motion · MIT
                </span>
                <h1 className={s.display}>
                  Quiet components, lit with <span className={s.mark}>intent.</span>
                </h1>
                <p className={s.lede}>
                  Lumina is an accessible React component library drawn in <strong>ink</strong> and lit by a
                  single accent. Structure stays quiet; whatever is on, selected or focused glows{' '}
                  <strong>lumen</strong>.
                </p>
                <CopyInstall />
                <div className={s.ctaRow}>
                  <Button asChild size="lg">
                    <Link href="/docs/getting-started">
                      Read the docs <ArrowRightIcon />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href="#components">Browse components</a>
                  </Button>
                </div>
                <ul className={s.facts}>
                  <li><b>16</b> components</li>
                  <li><b>4.5:1</b> text contrast</li>
                  <li><b>3:1</b> control edges</li>
                  <li><b>0</b> gradients</li>
                </ul>
              </div>
              <HeroPanel />
            </div>
          </section>

          {/* ── Principles ─────────────────────────── */}
          <section className={s.section} aria-labelledby="principles-title">
            <div className={s.container}>
              <div className={s.sectionHead}>
                <span className={s.eyebrow}>Design language</span>
                <div>
                  <h2 id="principles-title" className={s.h2}>Ink &amp; Lumen</h2>
                </div>
              </div>
              <div className={s.principles}>
                <div className={s.principle}>
                  <div className={s.principleVisual} aria-hidden="true">
                    <span className={s.inkBar} />
                    <span className={`${s.inkBar} ${s.thin}`} />
                  </div>
                  <span className={`${s.mono} ${s.specNum}`}>01</span>
                  <h3>Ink for structure</h3>
                  <p>
                    Text, edges and primary actions are drawn in one warm ink on paper. No gradients, no glows, no
                    second brand colour competing for attention.
                  </p>
                </div>
                <div className={s.principle}>
                  <div className={s.principleVisual} aria-hidden="true">
                    <Switch defaultChecked tabIndex={-1} aria-hidden="true" style={{ pointerEvents: 'none' }} />
                    <span className={s.lampDot} />
                  </div>
                  <span className={`${s.mono} ${s.specNum}`}>02</span>
                  <h3>Lumen for state</h3>
                  <p>
                    One highlighter accent marks what is on, chosen or focused. When it appears it carries meaning,
                    so state is never ambiguous.
                  </p>
                </div>
                <div className={s.principle}>
                  <div className={s.principleVisual} aria-hidden="true">
                    <span className={`${s.mono}`} style={{ fontSize: '1.25rem' }}>4.5 : 1</span>
                  </div>
                  <span className={`${s.mono} ${s.specNum}`}>03</span>
                  <h3>Accessible by construction</h3>
                  <p>
                    Radix primitives for behaviour. Contrast-checked tokens, visible focus, forced-colors support and
                    motion that steps aside for <code>prefers-reduced-motion</code>.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ── Catalog ────────────────────────────── */}
          <section id="components" className={s.section} aria-labelledby="components-title">
            <div className={s.container}>
              <div className={s.sectionHead}>
                <span className={s.eyebrow}>Specimens · all live</span>
                <div>
                  <h2 id="components-title" className={s.h2}>Components</h2>
                  <p className={s.sectionLede} style={{ marginTop: '1rem' }}>
                    Every specimen below is the real component — click, type, tab through. Flip the theme in the
                    header and watch the same tokens redraw the page.
                  </p>
                </div>
              </div>
              <Specimens />
            </div>
          </section>

          {/* ── Tokens ─────────────────────────────── */}
          <section id="tokens" className={s.section} aria-labelledby="tokens-title">
            <div className={s.container}>
              <div className={s.sectionHead}>
                <span className={s.eyebrow}>CSS custom properties</span>
                <div>
                  <h2 id="tokens-title" className={s.h2}>Tokens</h2>
                  <p className={s.sectionLede} style={{ marginTop: '1rem' }}>
                    Every colour is an <code>oklch()</code> value, checked for contrast in both themes. Values shown
                    are read live from the page.
                  </p>
                </div>
              </div>
              <Tokens theme={theme} />
            </div>
          </section>

          {/* ── Closing band, in the opposite theme ─── */}
          <section className={`${s.band} ${dark ? 'lumina-light' : 'lumina-dark'}`} aria-labelledby="own-title">
            <div className={`${s.container} ${s.bandGrid}`}>
              <div>
                <span className={s.eyebrow}>
                  <span className={s.lampDot} /> Package or CLI
                </span>
                <h2 id="own-title" className={s.h2}>
                  Copy it. Own it.
                </h2>
                <p className={s.bandNote}>
                  Install the package, or let the CLI drop component source into your repo. This band is rendered
                  with <code>.{dark ? 'lumina-light' : 'lumina-dark'}</code> — themes scope to any subtree.
                </p>
                <div className={s.ctaRow} style={{ marginTop: '2rem' }}>
                  <Button asChild size="lg" variant="accent">
                    <Link href="/docs/getting-started">
                      Get started <ArrowRightIcon />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href={REPO}>
                      <GitHubIcon /> Star on GitHub
                    </a>
                  </Button>
                </div>
              </div>
              <div className={s.terminal}>
                <div className={s.terminalBar}>
                  <span className={s.dots} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={s.mono}>~/my-app</span>
                </div>
                <pre>
                  <span className={s.prompt}>$ </span>npx lumina-ui init{'\n'}
                  <span className={s.comment}>  ✓ Created styles/lumina-tokens.css</span>
                  {'\n'}
                  <span className={s.prompt}>$ </span>npx lumina-ui add button dialog switch{'\n'}
                  <span className={s.comment}>  ✓ components/ui/button.tsx</span>
                  {'\n'}
                  <span className={s.comment}>  ✓ components/ui/dialog.tsx</span>
                  {'\n'}
                  <span className={s.comment}>  ✓ components/ui/switch.tsx</span>
                </pre>
              </div>
            </div>
          </section>
        </main>

        <footer className={s.footer}>
          <div className={`${s.container} ${s.footerInner}`}>
            <span>Lumina UI · MIT {new Date().getFullYear()} · Created by Devnest.net</span>
            <nav aria-label="Footer">
              <Link href="/docs/getting-started">Docs</Link>
              <Link href="/docs/theming">Theming</Link>
              <a href={REPO}>GitHub</a>
              <a href={`${REPO}/issues`}>Issues</a>
            </nav>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  )
}

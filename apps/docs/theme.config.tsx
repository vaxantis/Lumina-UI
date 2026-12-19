import type { DocsThemeConfig } from 'nextra-theme-docs'
import React from 'react'
import { Logo } from './components/Logo'

const REPO = 'https://github.com/vaxantis/Lumina-UI'

const config: DocsThemeConfig = {
  logo: <Logo />,
  logoLink: '/',
  project: {
    link: REPO,
  },
  docsRepositoryBase: `${REPO}/tree/main/apps/docs`,
  // Nextra derives its accent from these; site.css replaces most uses with Lumina tokens.
  primaryHue: 225,
  primarySaturation: 74,
  nextThemes: {
    defaultTheme: 'system',
    storageKey: 'theme',
  },
  sidebar: {
    defaultMenuCollapseLevel: 1,
    toggleButton: true,
  },
  toc: {
    backToTop: true,
  },
  editLink: {
    text: 'Edit this page on GitHub',
  },
  feedback: {
    content: 'Questions? Open an issue',
    labels: 'docs',
  },
  footer: {
    text: (
      <span style={{ fontSize: '0.8125rem', color: 'var(--lumina-color-foreground-muted)' }}>
        Lumina UI · MIT {new Date().getFullYear()} · Created by Devnest.net
      </span>
    ),
  },
  useNextSeoProps() {
    return {
      titleTemplate: '%s – Lumina UI',
    }
  },
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta
        name="description"
        content="Calm, accessible React components with soft surfaces and one clear accent."
      />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    </>
  ),
}

export default config

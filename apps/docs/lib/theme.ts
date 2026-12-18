import * as React from 'react'

export type SiteTheme = 'light' | 'dark'

/**
 * One switch for the whole site. Lumina reads `data-theme` on <html>;
 * Nextra (next-themes) reads the `dark` class and the `theme` storage key.
 * Both are written together so the landing page and the docs agree.
 */
export function applyTheme(theme: SiteTheme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.classList.toggle('dark', theme === 'dark')
  root.classList.toggle('light', theme === 'light')
  root.style.colorScheme = theme
}

export function readTheme(): SiteTheme {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function useSiteTheme() {
  const [theme, setThemeState] = React.useState<SiteTheme>('light')

  React.useEffect(() => {
    setThemeState(readTheme())
  }, [])

  const setTheme = React.useCallback((next: SiteTheme) => {
    applyTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* storage may be unavailable */
    }
    setThemeState(next)
  }, [])

  return { theme, setTheme }
}

/** Runs before paint (injected in _document) so there is no flash of the wrong theme. */
export const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||((!t||t==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.dataset.theme=d?'dark':'light';r.style.colorScheme=d?'dark':'light'}catch(e){}})();`

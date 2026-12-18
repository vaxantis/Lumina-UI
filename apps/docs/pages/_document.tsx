import { Html, Head, Main, NextScript } from 'next/document'
import { themeScript } from '../lib/theme'

export default function Document() {
  return (
    <Html lang="en" suppressHydrationWarning>
      <Head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        {/* Set data-theme before first paint so Lumina tokens never flash */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}

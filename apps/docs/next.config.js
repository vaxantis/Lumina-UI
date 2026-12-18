const withNextra = require('nextra')({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.tsx',
})

module.exports = withNextra({
  reactStrictMode: true,
  transpilePackages: ['@lumina-ui/react'],
  async redirects() {
    // The old showcase now lives on the home page
    return [{ source: '/demo', destination: '/', permanent: true }]
  },
})

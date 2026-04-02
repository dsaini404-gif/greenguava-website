/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: process.env.NODE_ENV === 'production' ? '/greenguava-tech-labs' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/greenguava-tech-labs/' : '',
}

module.exports = nextConfig

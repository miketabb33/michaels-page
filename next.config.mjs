/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
  compiler: {
    styledComponents: {
      displayName: true,
      ssr: true,
    },
  },
}

export default nextConfig

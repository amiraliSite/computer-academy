/** @type {import('next').NextConfig} */
const repo = 'computer-academy';
const isDev = process.env.NODE_ENV === 'development';

const nextConfig = {
  output: 'export',
  basePath: isDev ? '' : `/${repo}`,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;

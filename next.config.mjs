import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  // Write each page as folder/index.html so any static host serves clean URLs
  trailingSlash: true,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  // Keep the production build under ~1 GB so it fits small build machines (Coaade workspaces have 2 GB).
  // Together with `next build --webpack` and the heap cap in package.json, this takes the build from
  // about 4.7 GB to about 0.7 GB of memory.
  experimental: {
    cpus: 1,
    webpackMemoryOptimizations: true,
    webpackBuildWorker: false,
  },
};

export default withMDX(config);

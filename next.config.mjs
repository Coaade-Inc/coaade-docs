import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  // Write each page as folder/index.html so any static host serves clean URLs
  trailingSlash: true,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  // Keep the production build inside a 2 GB Coaade workspace, where the project's own files (node_modules
  // included, about 0.8 GB) count toward the 2 GB too. With `next build --webpack` and the heap cap in
  // package.json: one page worker, webpack's memory optimizations, and each compiler in its own worker
  // process, which exits and frees its memory before the pages are generated. Peak: about 1.9 GB in all.
  experimental: {
    cpus: 1,
    webpackMemoryOptimizations: true,
    webpackBuildWorker: true,
  },
};

export default withMDX(config);

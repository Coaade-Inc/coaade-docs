import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  // Write each page as folder/index.html so any static host serves clean URLs
  trailingSlash: true,
  reactStrictMode: true,
};

export default withMDX(config);

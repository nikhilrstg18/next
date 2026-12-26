import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

const isExport = process.env.NEXT_PUBLIC_EXPORT === 'true';

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  output: isExport ? 'export' : undefined,
  basePath: isExport ? '/next' : undefined,
  assetPrefix: isExport ? '/next' : undefined,
  images: {
    unoptimized: true,
  },
};

export default withMDX(config);

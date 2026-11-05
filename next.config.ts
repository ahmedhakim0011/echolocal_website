import type { NextConfig } from 'next';

// Static export: `npm run build` writes plain files to out/, which any static host can serve.
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};
export default config;

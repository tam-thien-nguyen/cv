import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Web3Forms access key from `App/.env` (EMAIL_ACCESS_KEY). Only NEXT_PUBLIC_* vars reach the browser
  // automatically, so it is inlined here at build time. The key is public by design.
  env: { EMAIL_ACCESS_KEY: process.env.EMAIL_ACCESS_KEY ?? "" },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);

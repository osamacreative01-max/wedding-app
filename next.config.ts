import type { NextConfig } from "next";

// "export" makes a plain folder (out/) that any free static host can serve.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: __dirname },
};

export default config;

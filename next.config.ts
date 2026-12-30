import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repoPath = "/mosyn-studio-web";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: isProd ? repoPath : "",
  assetPrefix: isProd ? `${repoPath}/` : "",
};

export default nextConfig;

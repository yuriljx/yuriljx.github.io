import type { NextConfig } from "next";

const isGitHubPages =
  process.env.GITHUB_PAGES === "true" || process.env.npm_lifecycle_event === "build:pages";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : undefined,
  trailingSlash: isGitHubPages,
};

export default nextConfig;

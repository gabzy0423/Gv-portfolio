import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      { source: "/projects/project-one", destination: "/projects/devcore-digital-solutions-agency", permanent: true },
      { source: "/projects/project-two", destination: "/projects/balay-ni-isay-resort-website", permanent: true },
      { source: "/projects/project-three", destination: "/projects/the-learning-lab", permanent: true },
      { source: "/projects/project-four", destination: "/projects/gopasig-fleet-transit-operations-platform", permanent: true },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

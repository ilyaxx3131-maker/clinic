/** @type {import('next').NextConfig} */
const nextConfig = {
  // Permit this machine's private LAN address for phone previews in development.
  allowedDevOrigins: ["192.168.70.138"],
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

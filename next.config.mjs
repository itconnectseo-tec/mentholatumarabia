/** @type {import('next').NextConfig} */
const nextConfig = {
  // The Docker image runs Next's standalone server (smaller image). The PM2
  // setup on the server keeps using `next start`, so this is opt-in.
  ...(process.env.NEXT_OUTPUT === "standalone" ? { output: "standalone" } : {}),
  trailingSlash: true,
  turbopack: {},
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.mentholatumarabia.com",
      },
      {
        protocol: "https",
        hostname: "cdn.mentholatumarabia.com",
      },
    ],
  },
};

export default nextConfig;

import type { NextConfig } from "next";

/**
 * NextAuth reads `NEXTAUTH_SECRET` in middleware (Edge) and in API routes.
 * Local clones often omit `.env`, which previously produced opaque 500s.
 */
if (!process.env.NEXTAUTH_SECRET) {
  if (process.env.NODE_ENV === "production") {
    console.warn(
      "[next.config] NEXTAUTH_SECRET is not set. Set it in your host environment or auth will fail at runtime.",
    );
  } else {
    process.env.NEXTAUTH_SECRET =
      "local-dev-only-nextauth-secret-not-for-production-min-32-chars!!";
  }
}

if (!process.env.NEXTAUTH_URL && process.env.NODE_ENV !== "production") {
  process.env.NEXTAUTH_URL = "http://localhost:3000";
}
if (!process.env.NEXT_PUBLIC_APP_URL && process.env.NODE_ENV !== "production") {
  process.env.NEXT_PUBLIC_APP_URL = "http://localhost:3000";
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;

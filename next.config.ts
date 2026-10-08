import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // The parent CRM folder has its own lockfile; pin the root so Turbopack
  // does not pick the wrong one.
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Addresses from the church's old Wix site, so existing links still work.
  async redirects() {
    return [
      { source: "/join-us", destination: "/visit", permanent: true },
      { source: "/general-1", destination: "/visit#week", permanent: true },
      { source: "/about", destination: "/story", permanent: true },
      { source: "/leadership", destination: "/story#pastor", permanent: true },
      { source: "/what-s-happening", destination: "/story#newsletter", permanent: true },
      { source: "/dr-alex-j-moses-sr-family-life-cent", destination: "/family-life-center", permanent: true },
    ];
  },
};

export default nextConfig;

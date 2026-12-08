/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The new homepage was briefly live at /en/ecosystem before it replaced /en.
  async redirects() {
    return [{ source: "/:locale(en|bs)/ecosystem", destination: "/en", permanent: true }];
  },
};

export default nextConfig;

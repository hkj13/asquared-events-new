/** @type {import('next').NextConfig} */
const nextConfig = {
  // The previous event-centric sitemap maps onto the new 7-page architecture.
  async redirects() {
    return [
      { source: "/work", destination: "/events", permanent: true },
      { source: "/work/:slug*", destination: "/events", permanent: true },
      { source: "/services", destination: "/", permanent: true },
      { source: "/about", destination: "/founders-desk", permanent: true },
      { source: "/journal", destination: "/founders-desk#reflections", permanent: true },
      { source: "/journal/:slug*", destination: "/founders-desk#reflections", permanent: true },
      { source: "/contact", destination: "/enquire", permanent: true },
      // Workshops page replaced by The Magic Book Club.
      { source: "/workshops", destination: "/magic-book-club", permanent: true },
      { source: "/workshops/:slug*", destination: "/events", permanent: true },
    ];
  },
};

export default nextConfig;

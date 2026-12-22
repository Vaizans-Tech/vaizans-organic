/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old product links (already shared on Facebook/WhatsApp) keep working.
  // /products/<id> then redirects on to the product's English URL.
  async redirects() {
    return [
      {
        source: "/pages/productDetails/:id",
        destination: "/products/:id",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

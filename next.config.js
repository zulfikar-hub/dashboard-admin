/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // wajib untuk static export
  basePath: '/dashboard-admin', // ganti dengan nama repo GitHub kamu
  images: {
    unoptimized: true, // supaya gambar jalan di GitHub Pages
  },
};

module.exports = nextConfig;

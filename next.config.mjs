// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,
//   compress: true,
//   poweredByHeader: false,
//   images: {
//     unoptimized: true
//   }
// };

// export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  images: {
    unoptimized: true
  },
  // Add headers for PDF viewing
  async headers() {
    return [
      {
        source: '/resume.pdf',
        headers: [
          {
            key: 'Content-Disposition',
            value: 'inline', // This opens PDF in browser instead of downloading
          },
        ],
      },
    ];
  },
};

export default nextConfig;
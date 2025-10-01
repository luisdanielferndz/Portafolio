
// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     images: {
//       // Opción A: lista de dominios
//       domains: [
//         'tailwindcss.com',
//         'images.unsplash.com',
//         'cdn1.iconfinder.com',
//         'dummyimage.com',
//         'images.unsplash.com'
//       ],
//       // Opción B (más granular): patrones remotos
//       remotePatterns: [
//         {
//           protocol: 'https',
//           hostname: 'tailwindcss.com',
//           port: '',
//           pathname: '/plus-assets/**',
//         },
//         {
//           protocol: 'https',
//           hostname: 'images.unsplash.com',
//           port: '',
//           pathname: '/**',
//         },
//         {
//           protocol: 'https',
//           hostname: 'cdn1.iconfinder.com',
//           port: '',
//           pathname: '/data/**',
//         },
//       ],
//     },
//   }
  
//   export default nextConfig;
  

/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: {
    locales: ['es', 'en', 'pt'],
    defaultLocale: 'es',
    localeDetection: true, // activa detección automática
  },
  images: {
    domains: [
      'tailwindcss.com',
      'images.unsplash.com',
      'cdn1.iconfinder.com',
      'dummyimage.com'
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tailwindcss.com',
        port: '',
        pathname: '/plus-assets/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn1.iconfinder.com',
        port: '',
        pathname: '/data/**',
      },
    ],
  },
};

export default nextConfig;

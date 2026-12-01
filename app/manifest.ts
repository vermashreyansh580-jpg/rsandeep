import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'R Sandeep Photography — Best Photographer in Gorakhpur',
    short_name: 'R Sandeep Photo',
    description:
      'Best wedding, candid, pre-wedding, and maternity photographer in Golghar, Gorakhpur & Siswa Bazar, Maharajganj.',
    start_url: '/',
    display: 'standalone',
    background_color: '#07090e',
    theme_color: '#d4af37',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/assets/images/logo-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/assets/images/logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}

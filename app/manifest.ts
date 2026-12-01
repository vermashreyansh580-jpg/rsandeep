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
        src: '/icon',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}

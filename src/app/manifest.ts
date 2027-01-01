import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Nasuru Windows Technologies',
    short_name: 'Nasuru Windows',
    description:
      'Aluminium windows, glass doors, curtain wall and glass, supplied and installed across Nigeria.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f3f6fa',
    theme_color: '#2F5D8C',
    icons: [],
  };
}

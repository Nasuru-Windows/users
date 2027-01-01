import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Nasuru Windows Technologies',
    short_name: 'Nasuru Windows',
    description:
      'Aluminium windows, glass doors, curtain wall and glass, supplied and installed across Nigeria.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAF6F2',
    theme_color: '#8B0E14',
    icons: [],
  };
}

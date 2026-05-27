import { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Dieudonne Soro — Portfolio',
    short_name: 'DS Portfolio',
    description: 'Portfolio de Dieudonne Soro - Développeur Web & IA, solutions tech pour l\'Afrique',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#00E5C0',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}

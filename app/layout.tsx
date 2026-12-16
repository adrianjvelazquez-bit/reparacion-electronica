import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './site.css'

const SITE_URL = 'https://www.reparacionelectronica.tech'
const TITLE =
  'Reparación de Electrónica Industrial a Nivel Componente en México y el Extranjero | PLC, Variadores, Servodrives | Reparación Electrónica .Tech'
const DESCRIPTION =
  'Especialistas en reparación de electrónica industrial a nivel componente en México y el extranjero: PLC, variadores, servodrives, fuentes, tarjetas electrónicas y equipo descontinuado sin soporte de fabricante. Garantía de 6 meses.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: 'Reparación Electrónica .Tech',
  keywords: [
    'reparación electrónica industrial',
    'reparación a nivel componente',
    'reparación de PLC',
    'reparación de variadores de frecuencia',
    'reparación de servodrives',
    'reparación de fuentes de poder',
    'reparación de tarjetas electrónicas',
    'equipo descontinuado sin soporte de fabricante',
    'México',
    'Huamantla',
    'Tlaxcala',
    'industrial electronics repair',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon-48x48.png', type: 'image/png', sizes: '48x48' },
      { url: '/icon-96x96.png', type: 'image/png', sizes: '96x96' },
      { url: '/icon-144x144.png', type: 'image/png', sizes: '144x144' },
      { url: '/icon-192x192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512x512.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Reparación Electrónica .Tech',
    locale: 'es_MX',
    alternateLocale: ['en_US'],
    title: 'Reparación de Electrónica Industrial a Nivel Componente en México y el Extranjero',
    description:
      'PLC, variadores, servodrives, fuentes, tarjetas electrónicas y equipo descontinuado sin soporte de fabricante. Envíos desde todo México y el extranjero. Garantía de 6 meses.',
    images: [{ url: '/icon-512x512.png', width: 512, height: 512, alt: 'Reparación Electrónica .Tech' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#0B1F3A',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Reparación Electrónica .Tech',
      inLanguage: ['es-MX', 'en'],
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#business`,
      name: 'Reparación Electrónica .Tech',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon-512x512.png`,
      image: `${SITE_URL}/icon-512x512.png`,
      description:
        'Reparación de electrónica industrial a nivel componente: PLC, variadores, servodrives, fuentes, tarjetas electrónicas y equipo descontinuado sin soporte de fabricante.',
      telephone: ['+52 442 492 68 03', '+52 961 812 04 50'],
      email: 'contacto@reparacionelectronica.tech',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '18 de Octubre 19, Col. San Lucas',
        postalCode: '90507',
        addressLocality: 'Huamantla',
        addressRegion: 'Tlaxcala',
        addressCountry: 'MX',
      },
      areaServed: [
        { '@type': 'Country', name: 'México' },
        'Querétaro',
        'Puebla',
        'Hidalgo',
        'Bajío',
        'Ciudad de México',
        'Nuevo León',
        'Jalisco',
        'Internacional',
      ],
      knowsLanguage: ['es', 'en'],
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

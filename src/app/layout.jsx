import Layout from '../components/Layout';
import '../index.css';
import '../App.css';
import { Inter, Outfit } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'optional',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800', '900'],
  variable: '--font-outfit',
  display: 'optional',
});

export const metadata = {
  metadataBase: new URL('https://lovneo.com'),
  title: 'LOVnEo | Apps, Web Platforms and AI Solutions',
  description: 'LOVnEo crafts high-performance web applications, fluid mobile experiences, and AI integrations for modern businesses.',
  applicationName: 'LOVnEo',
  creator: 'Divakar Babu',
  publisher: 'LOVnEo Software Studio',
  keywords: ['LOVnEo', 'software studio', 'web applications', 'mobile apps', 'AI solutions', 'React', 'Flutter'],
  icons: {
    icon: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'LOVnEo | Apps, Web Platforms and AI Solutions',
    description: 'High-performance web applications, mobile experiences, and AI integrations for modern businesses.',
    type: 'website',
    siteName: 'LOVnEo',
    images: ['/images/hero_bg_premium.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LOVnEo | Apps, Web Platforms and AI Solutions',
    description: 'High-performance web applications, mobile experiences, and AI integrations for modern businesses.',
    images: ['/images/hero_bg_premium.png'],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a0a0b',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable}`}>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}

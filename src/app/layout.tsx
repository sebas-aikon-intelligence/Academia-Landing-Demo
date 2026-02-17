import type { Metadata } from 'next';
import { Montserrat, Open_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const montserrat = Montserrat({
  variable: '--font-heading',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

const openSans = Open_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Valida tu Bachillerato Online | IESAH Colombia',
  description:
    'Termina tu bachillerato 100% online, a tu ritmo, desde casa. Clases virtuales en vivo con profesores reales. Diploma oficial válido en Colombia y el mundo. Inscríbete en IESAH.',
  keywords: [
    'bachillerato online',
    'validar bachillerato',
    'bachillerato virtual Colombia',
    'diploma bachiller online',
    'IESAH',
    'educación virtual Colombia',
    'terminar bachillerato',
    'ICFES',
    'Saber 11',
  ],
  authors: [{ name: 'IESAH - Institución Educativa San Agustín de Hipona' }],
  openGraph: {
    title: 'Valida tu Bachillerato Online | IESAH Colombia',
    description:
      'Termina tu bachillerato 100% online, a tu ritmo, desde casa. Diploma oficial válido en Colombia y el mundo.',
    url: 'https://iesah.com',
    siteName: 'IESAH',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Valida tu Bachillerato Online | IESAH Colombia',
    description:
      'Termina tu bachillerato 100% online con clases en vivo. Diploma oficial.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${montserrat.variable} ${openSans.variable} antialiased`}
        style={{ fontFamily: 'var(--font-body)' }}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

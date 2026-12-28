import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/features/WhatsAppButton';
import JsonLd from '@/components/seo/JsonLd';
import { GoogleTagManager, GoogleTagManagerNoScript } from '@/components/tracking/GoogleTagManager';
import PageContext from '@/components/tracking/PageContext';
import { generateLocalBusinessSchema, generateOrganizationSchema, generateWebsiteSchema } from '@/lib/schema';
import { defaultMetadata } from '@/lib/metadata';

const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={archivo.variable}>
      <head>
        {/* Schema.org JSON-LD */}
        <JsonLd data={generateLocalBusinessSchema()} />
        <JsonLd data={generateOrganizationSchema()} />
        <JsonLd data={generateWebsiteSchema()} />
      </head>
      <body className="antialiased">
        {/* Google Tag Manager, with the container ID from NEXT_PUBLIC_GTM_ID. The page type is
            pushed ahead of the loader, so GTM has it before the container starts. */}
        <GoogleTagManagerNoScript />
        <PageContext />
        <GoogleTagManager />
        <Header />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

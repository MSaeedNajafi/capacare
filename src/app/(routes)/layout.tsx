import '@/styles/globals.scss';
import { Footer } from '@/ui/components/sections/footer';
import { Header } from '@/ui/components/sections/header';
import { NextUIProvider } from '@nextui-org/react';
import classNames from 'classnames';
import type { Metadata } from 'next';
import { Nunito_Sans, Raleway } from 'next/font/google';

const nunitoSans = Nunito_Sans({
  weight: ['900'], // Black
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-nunito-sans',
});

const raleway = Raleway({
  weight: ['400', '500', '600', '700', '800', '900'], // Regular, medium, semibold, bold, extrabold, black
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-raleway',
});

export const metadata: Metadata = {
  title: 'Capacare',
  description: 'Capacare is a non-profit organization that provides healthcare services in rural areas of Africa.',
  openGraph: {
    images: [
      {
        url: '/public/logos/apple-touch-icon.png',
        width: 1200,
        height: 630,
        alt: 'An example image',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image', // Ensures Twitter uses large image format
    images: [
      {
        url: '/public/logos/apple-touch-icon.png',
        width: 1200,
        height: 630,
        alt: 'An example Twitter image',
        type: 'image/png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // TODO: Fix the main layout here, i.e. max-width container, etc.
    <html lang="en">
      <body className={classNames(nunitoSans.variable, raleway.variable, 'bg-background text-foreground antialiased light')}>
        <NextUIProvider>
          <Header className="header-container" />
          {/* TODO: Use loading feature to show loading content: https://nextjs.org/docs/app/building-your-application/routing/loading-ui-and-streaming */}
          <main className="main-container">{children}</main>
          <Footer className="footer-container" />
        </NextUIProvider>
      </body>
    </html>
  );
}

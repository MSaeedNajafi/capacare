import '@/styles/globals.css';
import { Footer } from '@/ui/components/sections/footer';
import { Header } from '@/ui/components/sections/header';
import { NextUIProvider } from '@nextui-org/react';
import type { Metadata } from 'next';
import { Khula } from 'next/font/google';

const khula = Khula({
  weight: ['300', '400', '600', '700', '800'], // light, regular, semi-bold, bold, extra-bold
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-khula',
});

export const metadata: Metadata = {
  title: 'Capacare',
  description: 'Capacare is a non-profit organization that provides healthcare services in rural areas of Africa.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // TODO: Fix the main layout here, i.e. max-width container, etc.
    <html lang="en">
      <body className={khula.className}>
        <NextUIProvider>
          <div className="box capacareTheme">
            <Header />
            {/* TODO: Use loading feature to show loading content: https://nextjs.org/docs/app/building-your-application/routing/loading-ui-and-streaming */}
            <main className="mt-24">{children || 'loading page content...(or something)'}</main>
            <Footer />
          </div>
        </NextUIProvider>
      </body>
    </html>
  );
}

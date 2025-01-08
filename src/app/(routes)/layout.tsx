import '@/styles/globals.scss';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { NextUIProvider } from '@nextui-org/react';
import classNames from 'classnames';
import type { Metadata } from 'next';
import { Nunito_Sans, Raleway } from 'next/font/google';
import { ScrollIndicator } from '@/components/common/scroll-indicator';
import { getNavigation } from '@/lib/sanity/get-navigation';
// import { getSiteFooter } from '@/lib/sanity/get-footer';
import { CookieConsentManager } from '@/components/cookie-consent-manager';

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navigation = await getNavigation();

  const enabledNavItems = navigation.navItems.filter((item) => {
    if (item.children) {
      item.children = item.children.filter((child) => child.isEnabled);
    }
    return item.isEnabled;
  });

  // const getFoter = await getSiteFooter();
  // const { footer } = getFoter;

  return (
    <html lang="en">
      <body className={classNames(nunitoSans.variable, raleway.variable, 'bg-background text-foreground antialiased light')}>
        <NextUIProvider>
          <Header className="header-container" navItems={enabledNavItems} />
          <CookieConsentManager />

          <main className="main-container">{children}</main>
          {/* <Footer className="footer-container" footerData={footer} navItems={enabledNavItems} /> */}
          <ScrollIndicator />
        </NextUIProvider>
      </body>
    </html>
  );
}

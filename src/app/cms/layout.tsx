import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sanity Studio',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

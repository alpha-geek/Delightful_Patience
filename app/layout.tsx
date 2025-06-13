import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Delightful Patience Beauty Studio - Premium Beauty Treatments in Cape Town',
  description: 'Experience luxury beauty treatments at Delightful Patience Beauty Studio in Mowbray, Cape Town. Facials, nail services, massage therapy, and more. Book your appointment today.',
  keywords: 'beauty salon, Cape Town, Mowbray, facials, nail services, massage, beauty treatments',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
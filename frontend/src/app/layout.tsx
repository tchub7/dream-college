import type { Metadata } from 'next';
import {
  Inter,
  Martian_Mono,
  Mona_Sans,
  Spline_Sans_Mono,
} from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import Ribbon from '@/ribbon/Ribbon';

const monaSans = Mona_Sans({
  subsets: ['latin'],
  variable: '--font-mona-sans',
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800'],
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-spline-sans-mono',
  display: 'swap',
});

const martianMono = Martian_Mono({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-martian-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dream College',
  description: 'Dream College frontend application',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        `${inter.variable} ${monaSans.variable} ${splineSansMono.variable} ${martianMono.variable} h-full antialiased`,
      )}>
      <body className="min-h-full flex flex-col font-inter">
        <Ribbon />
        {children}
      </body>
    </html>
  );
}

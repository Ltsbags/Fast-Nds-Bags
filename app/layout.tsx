import type { Metadata } from 'next';
import { Manrope, Inter } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Fast Nds Bags | Premium Bag Manufacturer Dharavi Mumbai',
  description: 'Custom & bulk bag manufacturing in Dharavi, Mumbai. High-quality backpacks, school bags, corporate laptop bags, tote bags, jute bags & duffles.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="bg-[#FFF9F3] text-[#171717] antialiased selection:bg-[#F97316] selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

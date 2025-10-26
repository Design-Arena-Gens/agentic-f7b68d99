import type { Metadata } from 'next';
import './globals.css';
import { Poppins, Open_Sans } from 'next/font/google';
import { PointsProvider } from '@/components/PointsProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const poppins = Poppins({ subsets: ['latin'], weight: ['600','700','800'], variable: '--font-poppins' });
const openSans = Open_Sans({ subsets: ['latin'], variable: '--font-open-sans' });

export const metadata: Metadata = {
  title: 'Gamified Portfolio | Umer',
  description: 'Explore a gamified portfolio with interactive projects, animations and rewards.',
  metadataBase: new URL('https://agentic-f7b68d99.vercel.app'),
  themeColor: '#6366F1',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${openSans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 bg-black/80 text-white px-4 py-2 rounded-md z-50">Skip to content</a>
        <PointsProvider>
          <Navbar />
          <main id="main" className="min-h-screen">{children}</main>
          <Footer />
        </PointsProvider>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Link from 'next/link';
import './globals.css';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});

export const metadata: Metadata = {
  title: 'BuildMyCar - Plan Your Dream Car Build',
  description:
    'Choose your car. Pick your parts. Share your build with the world. Like PCPartPicker, but for aftermarket car modifications.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} font-sans antialiased bg-gray-950 text-gray-100 min-h-screen`}>
        <nav className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14">
              <Link
                href="/"
                className="text-lg font-bold text-orange-500 hover:text-orange-400 transition-colors"
              >
                BuildMyCar
              </Link>
              <div className="flex items-center gap-4">
                <Link
                  href="/builds"
                  className="text-sm text-gray-400 hover:text-gray-100 transition-colors"
                >
                  Browse Builds
                </Link>
                <Link
                  href="/build/new"
                  className="text-sm bg-orange-600 text-white px-3 py-1.5 rounded-lg hover:bg-orange-500 transition-colors font-medium"
                >
                  Start a Build
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}

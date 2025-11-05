import './globals.css';
import type { ReactNode } from 'react';
import { Header } from '../components/Header';
import Providers from './providers';

export const metadata = {
  title: 'Clothing Shop',
  description: 'Trendy apparel for everyone',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Providers>
          <Header />
          <main className="container mx-auto px-4 py-8">{children}</main>
        </Providers>
      </body>
    </html>
  );
}

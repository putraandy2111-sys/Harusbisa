import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HarvestMoon POS',
  description: 'Aplikasi kasir HarvestMoon untuk retail sederhana',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

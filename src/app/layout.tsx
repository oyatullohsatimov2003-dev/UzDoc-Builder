import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin', 'cyrillic'],
});

export const metadata: Metadata = {
  title: 'UzDoc Builder — Obyektivka, Resume, Tarjimai hol va Ariza',
  description:
    'Obyektivka (Ma’lumotnoma), zamonaviy Resume, Tarjimai hol va Arizalarni tez, bepul va maxfiy tayyorlash konstruktori.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 text-slate-900 font-sans">{children}</body>
    </html>
  );
}

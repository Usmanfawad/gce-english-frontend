import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Providers } from '@/components/providers';
import { ToastContainer } from '@/components/ui/toast';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'GCE English - AI-Powered Exam Paper Generator',
    template: '%s | GCE English',
  },
  description: 'Generate personalized GCE O-Level English exam papers with AI. Practice with custom difficulty levels, topics, and paper formats.',
  keywords: ['GCE', 'O-Level', 'English', 'exam', 'practice papers', 'AI', 'education'],
  authors: [{ name: 'GCE English Team' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'GCE English',
    title: 'GCE English - AI-Powered Exam Paper Generator',
    description: 'Generate personalized GCE O-Level English exam papers with AI.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        <Providers>
          {children}
          <ToastContainer />
        </Providers>
      </body>
    </html>
  );
}

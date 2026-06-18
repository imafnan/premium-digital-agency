import type { Metadata } from 'next';
import { Outfit, Inter } from 'next/font/google';
import { AuthProvider } from '../contexts/AuthContext';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Apex Creative | Premium Digital & Design Agency',
  description: 'We craft next-generation websites, digital experiences, and high-performance product designs for forward-thinking brands.',
  keywords: 'digital agency, UI/UX design, creative studio, web development, brand identity, SaaS design, Next.js portfolio',
  openGraph: {
    title: 'Apex Creative | Premium Digital & Design Agency',
    description: 'We craft next-generation websites, digital experiences, and high-performance product designs for forward-thinking brands.',
    url: 'https://apexcreative.agency',
    siteName: 'Apex Creative',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200',
        width: 1200,
        height: 630,
        alt: 'Apex Creative Agency UI Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apex Creative | Premium Digital & Design Agency',
    description: 'We craft next-generation websites, digital experiences, and high-performance product designs.',
    images: ['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200'],
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} dark scroll-smooth`}>
      <body className="min-h-screen bg-[#030712] text-zinc-100 antialiased flex flex-col font-sans select-none">
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#09090b',
                color: '#f4f4f5',
                border: '1px solid #27272a',
                borderRadius: '8px',
              },
              success: {
                iconTheme: {
                  primary: '#10b981',
                  secondary: '#09090b',
                },
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Varshan K | Full Stack Developer & AI Engineer',
  description: 'Portfolio of Varshan K, a Full Stack Developer and AI Engineer building web applications, APIs, data workflows, and AI-powered tools with React, Next.js, TypeScript, and Python.',
  keywords: ['Varshan K', 'Full Stack Developer', 'AI Engineer', 'Python', 'TypeScript', 'React', 'Next.js', 'FastAPI', 'Machine Learning', 'PostgreSQL', 'MongoDB'],
  authors: [{ name: 'Varshan K' }],
  openGraph: {
    title: 'Varshan K | Full Stack Developer & AI Engineer',
    description: 'Full Stack Developer and AI Engineer building practical applications, APIs, and AI-powered experiences.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Varshan K | Full Stack Developer & AI Engineer',
    description: 'Full Stack Developer and AI Engineer building practical applications, APIs, and AI-powered experiences.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark overflow-x-hidden" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}

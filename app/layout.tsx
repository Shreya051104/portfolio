import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from '@/components/Providers';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ScrollProgress } from '@/components/ScrollProgress';
import { BackToTop } from '@/components/BackToTop';

export const viewport: Viewport = {
  themeColor: '#0b0f19',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Shreya Tripathi | Software Developer | Java & Full-Stack Engineer',
  description:
    "Official software developer portfolio of Shreya Tripathi. MCA student specializing in Java, Spring Boot, Golang, Apache Kafka, Python, React.js, Next.js, and database architectures.",
  keywords: [
    'Shreya Tripathi',
    'Software Developer',
    'Java Developer',
    'Spring Boot',
    'Backend Developer',
    'Full-Stack Developer',
    'Alliance University MCA',
    'DIT University BCA',
    'Python',
    'Apache Kafka',
    'MySQL',
    'Amazon Redshift',
    'React.js',
    'Next.js',
    'Portfolio'
  ],
  authors: [{ name: 'Shreya Tripathi', url: 'https://github.com/Shreya051104' }],
  creator: 'Shreya Tripathi',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://github.com/Shreya051104',
    title: 'Shreya Tripathi | Software Developer Portfolio',
    description:
      'MCA scholar & software developer specializing in Java, Spring Boot, Golang, distributed message systems, and full-stack web engineering.',
    siteName: 'Shreya Tripathi Portfolio',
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
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className="font-sans antialiased bg-[#fafafa] dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100 min-h-screen selection:bg-violet-600 selection:text-white transition-colors duration-300 flex flex-col">
        <Providers>
          <ScrollProgress />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}

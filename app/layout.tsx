import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Green Soul IT – Performance-Focused Marketing & Web Development',
  description: 'Green Soul IT delivers data-driven marketing, SEO, and performance campaigns that scale revenue for modern Bangladeshi businesses.',
  keywords: 'marketing agency, SEO, performance marketing, web development, Green Soul IT, Bangladesh',
  authors: [{ name: 'Green Soul IT' }],
  openGraph: {
    title: 'Green Soul IT – Performance-Focused Marketing & Web Development',
    description: 'Data-driven marketing, SEO, and performance campaigns that scale revenue for modern Bangladeshi businesses.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Green Soul IT',
    description: 'Performance-focused marketing and web development for modern Bangladeshi businesses.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.variable} font-sans antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}


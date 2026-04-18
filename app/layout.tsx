import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'
import CookieBanner from '@/components/CookieBanner'

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Billows - Pay Bills, Send Money, Manage Finances | All-in-One Financial App',
  description: 'Billows - Your all-in-one financial app for bill payments, remittances, and smart money management. Download now and experience seamless banking.',
  keywords: 'bill payments, remittances, financial app, money transfer, digital wallet, Nigeria, Ghana',
  authors: [{ name: 'Billows' }],
  icons: {
    icon: '/images/billows_appicon_dark.png',
    shortcut: '/images/billows_appicon_dark.png',
    apple: '/images/billows_appicon_dark.png',
  },
  openGraph: {
    title: 'Billows - Your All-in-One Financial Companion',
    description: 'Try Billows | the app that makes paying bills, sending money, and managing your finances easier than ever. Download now! 🚀',
    type: 'website',
    url: 'https://billows.com.ng',
    siteName: 'Billows',
    images: [
      {
        url: 'https://billows.com.ng/images/billows_appicon_dark.png',
        width: 1200,
        height: 630,
        alt: 'Billows - All-in-One Financial App',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Billows - Your All-in-One Financial Companion',
    description: 'Try Billows | the app that makes paying bills, sending money, and managing your finances easier than ever. Download now! 🚀',
    images: ['https://billows.com.ng/images/billows_appicon_dark.png'],
    creator: '@billows',
  },
  alternates: {
    canonical: 'https://billows.com.ng',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} font-sans`}>
        {children}
        <CookieBanner />
      </body>
    </html>
  )
}


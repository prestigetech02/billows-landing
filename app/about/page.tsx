import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AboutContent from '@/components/AboutContent'

export const metadata = {
  title: 'About Us | Billows',
  description: 'Learn about Billows - our mission, vision, and values. Discover how we\'re simplifying payments by Africans and for Africans.',
  alternates: {
    canonical: 'https://billows.com.ng/about',
  },
  openGraph: {
    title: 'About Us | Billows',
    description: 'Learn about Billows - our mission, vision, and values. Discover how we\'re simplifying payments by Africans and for Africans.',
    url: 'https://billows.com.ng/about',
    type: 'website',
  },
}

export default function About() {
  return (
    <main className="min-h-screen">
      <Header />
      <AboutContent />
      <Footer />
    </main>
  )
}


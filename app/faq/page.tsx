import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FAQContent from '@/components/FAQContent'

export const metadata = {
  title: 'Frequently Asked Questions | Billows',
  description: 'Find answers to common questions about Billows - your all-in-one financial app for bill payments, remittances, and smart money management.',
  alternates: {
    canonical: 'https://billows.com.ng/faq',
  },
  openGraph: {
    title: 'Frequently Asked Questions | Billows',
    description: 'Find answers to common questions about Billows - your all-in-one financial app for bill payments, remittances, and smart money management.',
    url: 'https://billows.com.ng/faq',
    type: 'website',
  },
}

export default function FAQ() {
  return (
    <main className="min-h-screen">
      <Header />
      <FAQContent />
      <Footer />
    </main>
  )
}


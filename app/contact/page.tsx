import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ContactContent from '@/components/ContactContent'

export const metadata = {
  title: 'Contact Us | Billows',
  description: 'Get in touch with Billows. Contact our support team for questions, technical support, or general inquiries about our financial services.',
  alternates: {
    canonical: 'https://billows.com.ng/contact',
  },
  openGraph: {
    title: 'Contact Us | Billows',
    description: 'Get in touch with Billows. Contact our support team for questions, technical support, or general inquiries about our financial services.',
    url: 'https://billows.com.ng/contact',
    type: 'website',
  },
}

export default function Contact() {
  return (
    <main className="min-h-screen">
      <Header />
      <ContactContent />
      <Footer />
    </main>
  )
}

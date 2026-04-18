import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'

export const metadata = {
  title: 'Scam Awareness | Billows',
  description: 'Learn how to protect yourself from financial scams and stay safe when using digital payment services.',
  alternates: {
    canonical: 'https://billows.com.ng/scam-awareness',
  },
  openGraph: {
    title: 'Scam Awareness | Billows',
    description: 'Learn how to protect yourself from financial scams and stay safe when using digital payment services.',
    url: 'https://billows.com.ng/scam-awareness',
    type: 'website',
  },
}

export default function ScamAwareness() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 py-20 sm:py-24 lg:py-32 pt-32 sm:pt-36 lg:pt-44">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Stay Safe from Scams
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
              Protect yourself and your money by learning about common scams and how to avoid them. Your security is our priority.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: Image Right, Text Left */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Text */}
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Phishing Scams
              </h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                Phishing scams are attempts to trick you into revealing personal information like passwords, PINs, or account details. Scammers often impersonate legitimate companies through emails, SMS, or phone calls.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <span className="text-primary text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    <strong>Never share your PIN or password</strong> with anyone, even if they claim to be from Billows support.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <span className="text-primary text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    <strong>Verify official channels:</strong> Billows will never ask for your password via email or phone.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <span className="text-primary text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    <strong>Check URLs carefully:</strong> Always ensure you&apos;re on the official Billows website or app.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="order-first lg:order-last">
              <div className="relative w-full h-80 lg:h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-red-100 to-orange-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-48 h-48 lg:w-64 lg:h-64 text-red-500 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Image Left, Text Right */}
      <section className="bg-gray-50 py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Image */}
            <div>
              <div className="relative w-full h-80 lg:h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-yellow-100 to-orange-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-48 h-48 lg:w-64 lg:h-64 text-yellow-600 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Right Column - Text */}
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Fake Payment Requests
              </h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                Scammers may send fake payment requests or invoices claiming to be from legitimate services. They often create urgency to pressure you into making payments quickly.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <span className="text-primary text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    <strong>Verify before paying:</strong> Always confirm payment requests through official Billows channels.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <span className="text-primary text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    <strong>Check recipient details:</strong> Verify the account name and number before sending money.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <span className="text-primary text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    <strong>Don&apos;t rush:</strong> Legitimate businesses won&apos;t pressure you to pay immediately.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Image Right, Text Left */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Text */}
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Social Engineering
              </h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                Social engineering involves manipulating people into divulging confidential information. Scammers use psychological tactics to gain your trust and extract sensitive data.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <span className="text-primary text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    <strong>Be skeptical:</strong> If something seems too good to be true, it probably is.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <span className="text-primary text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    <strong>Verify identities:</strong> Always confirm the identity of anyone requesting sensitive information.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <span className="text-primary text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    <strong>Use official support:</strong> Contact Billows support directly through the app or official website.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="order-first lg:order-last">
              <div className="relative w-full h-80 lg:h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-48 h-48 lg:w-64 lg:h-64 text-blue-500 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Image Left, Text Right */}
      <section className="bg-gray-50 py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Image */}
            <div>
              <div className="relative w-full h-80 lg:h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-green-100 to-teal-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-48 h-48 lg:w-64 lg:h-64 text-green-600 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Right Column - Text */}
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                How to Report Scams
              </h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                If you suspect you&apos;ve encountered a scam or have been a victim, it&apos;s important to report it immediately. Your report helps protect others and allows us to take action.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <span className="text-primary text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    <strong>Contact Billows Support:</strong> Report suspicious activity through our official support channels.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <span className="text-primary text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    <strong>Contact authorities:</strong> Report scams to your local law enforcement or cybercrime unit.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <span className="text-primary text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    <strong>Change credentials:</strong> If you&apos;ve shared any passwords or PINs, change them immediately.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Need Help?
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              If you have questions about security or suspect fraudulent activity, our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-medium text-sm hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Contact Support
              </a>
              <a
                href="mailto:support@billows.com.ng"
                className="px-6 py-3 bg-gray-100 text-gray-900 font-medium rounded-lg hover:bg-gray-200 transition-colors"
              >
                Send us a mail
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}


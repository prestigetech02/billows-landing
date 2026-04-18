import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Security | Billows',
  description: 'Billows Security - Learn about our security measures and how we protect your financial data.',
  alternates: {
    canonical: 'https://billows.com.ng/security',
  },
  openGraph: {
    title: 'Security | Billows',
    description: 'Billows Security - Learn about our security measures and how we protect your financial data.',
    url: 'https://billows.com.ng/security',
    type: 'website',
  },
}

export default function Security() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-12 sm:py-16 lg:py-20 pt-28 sm:pt-32 lg:pt-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Image */}
            <div className="order-2 lg:order-1">
              <div className="relative w-full h-80 lg:h-96 rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=600&fit=crop"
                  alt="Security"
                  fill
                  className="object-cover rounded-2xl"
                  draggable={false}
                  unoptimized
                />
              </div>
            </div>

            {/* Right Column - Content */}
            <div className="order-1 lg:order-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Your Security is Our Priority
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                We employ industry-leading security measures to protect your financial data and ensure safe, secure transactions every time.
              </p>
              <Link
                href="/privacy"
                className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-medium text-sm hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Learn More About Privacy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Security Features Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Multi-Layer Security Protection
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our comprehensive security framework ensures your data and transactions are protected at every level
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Encryption</h3>
              <p className="text-gray-700 leading-relaxed">
                All data is encrypted in transit and at rest using industry-standard AES-256 encryption to protect your sensitive information.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Two-Factor Authentication</h3>
              <p className="text-gray-700 leading-relaxed">
                Add an extra layer of security to your account with 2FA, requiring both your password and a verification code.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Transaction PINs</h3>
              <p className="text-gray-700 leading-relaxed">
                Every financial transaction requires a unique PIN, ensuring only authorized users can complete payments and transfers.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">KYC Verification</h3>
              <p className="text-gray-700 leading-relaxed">
                Know Your Customer verification ensures all users are properly identified, reducing fraud and maintaining platform integrity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Security Best Practices Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Security Best Practices
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow these guidelines to keep your account secure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                Use a Strong Password
              </h3>
              <p className="text-gray-700 leading-relaxed ml-11">
                Create a unique password with a combination of letters, numbers, and special characters. Avoid using easily guessable information like birthdays or names.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                Enable Two-Factor Authentication
              </h3>
              <p className="text-gray-700 leading-relaxed ml-11">
                Activate 2FA in your account settings to add an extra layer of protection. This ensures that even if someone has your password, they cannot access your account.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
                Keep Your PIN Private
              </h3>
              <p className="text-gray-700 leading-relaxed ml-11">
                Never share your transaction PIN with anyone, including Billows staff. We will never ask for your PIN via email, phone, or any other channel.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
                Monitor Your Account Regularly
              </h3>
              <p className="text-gray-700 leading-relaxed ml-11">
                Review your transaction history regularly and report any suspicious activity immediately. Set up transaction alerts to stay informed about account activity.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">5</span>
                Update Your App Regularly
              </h3>
              <p className="text-gray-700 leading-relaxed ml-11">
                Always keep your Billows app updated to the latest version. Updates often include important security patches and improvements.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">6</span>
                Be Wary of Phishing Attempts
              </h3>
              <p className="text-gray-700 leading-relaxed ml-11">
                Never click on suspicious links or provide your credentials to unverified sources. Billows will never ask for your password or PIN via email or text message.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-8 sm:p-12 lg:p-16 text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Have Security Concerns?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              If you notice any suspicious activity or have security concerns, contact our support team immediately.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="mailto:support@billows.com.ng"
                className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-medium text-sm hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl min-w-[180px] text-center"
              >
                Contact Support
              </a>
              <a
                href="tel:+2349069063200"
                className="inline-block bg-gray-100 text-gray-900 px-6 py-3 rounded-lg font-medium text-sm hover:bg-gray-200 transition-all duration-300 shadow-lg hover:shadow-xl min-w-[180px] text-center"
              >
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}


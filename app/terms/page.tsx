import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Terms and Conditions | Billows',
  description: 'Billows Terms and Conditions - Read our terms of service and user agreement.',
  alternates: {
    canonical: 'https://billows.com.ng/terms',
  },
  openGraph: {
    title: 'Terms and Conditions | Billows',
    description: 'Billows Terms and Conditions - Read our terms of service and user agreement.',
    url: 'https://billows.com.ng/terms',
    type: 'website',
  },
}

export default function TermsAndConditions() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="bg-white py-20 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Terms and Conditions
          </h1>
          <p className="text-gray-600 mb-8 text-lg">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                By accessing and using the Billows mobile application and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">2. Description of Service</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Billows is a financial technology platform that provides:
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 ml-4">
                <li>Bill payment services (airtime, data, electricity, TV subscriptions)</li>
                <li>Money transfer and remittance services</li>
                <li>Digital wallet functionality</li>
                <li>QR code payment solutions</li>
                <li>Financial analytics and insights</li>
                <li>AI-powered financial planning tools</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">3. User Accounts and Registration</h2>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">3.1 Account Creation</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                To use our services, you must create an account by providing accurate, current, and complete information. You are responsible for maintaining the confidentiality of your account credentials.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">3.2 Account Security</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                You are responsible for:
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 ml-4">
                <li>Maintaining the security of your account password and PIN</li>
                <li>All activities that occur under your account</li>
                <li>Notifying us immediately of any unauthorized use</li>
                <li>Ensuring your contact information is up to date</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">4. Eligibility and KYC Requirements</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                To use our services, you must:
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 ml-4">
                <li>Be at least 16 years old</li>
                <li>Reside in a country where our services are available</li>
                <li>Complete Know Your Customer (KYC) verification as required</li>
                <li>Provide accurate identification documents</li>
                <li>Comply with all applicable laws and regulations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">5. Financial Transactions</h2>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">5.1 Transaction Authorization</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                By initiating a transaction, you authorize us to process the payment according to your instructions. All transactions are final and cannot be reversed unless required by law or as specified in our refund policy.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">5.2 Fees and Charges</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We charge fees for certain transactions and services. All fees are displayed before you complete a transaction. You agree to pay all applicable fees associated with your use of our services.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">5.3 Transaction Limits</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Transaction limits may apply based on your account verification level and regulatory requirements. We reserve the right to modify these limits at any time.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">6. Prohibited Activities</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                You agree not to:
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 ml-4">
                <li>Use the service for any illegal purpose or in violation of any laws</li>
                <li>Engage in money laundering, fraud, or other financial crimes</li>
                <li>Attempt to gain unauthorized access to our systems or other users&apos; accounts</li>
                <li>Interfere with or disrupt the service or servers</li>
                <li>Use automated systems to access the service without permission</li>
                <li>Share your account credentials with others</li>
                <li>Reverse engineer or attempt to extract source code</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">7. Intellectual Property</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                All content, features, and functionality of the Billows service, including but not limited to text, graphics, logos, icons, images, and software, are the exclusive property of Billows and are protected by copyright, trademark, and other intellectual property laws.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">8. Limitation of Liability</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                To the maximum extent permitted by law, Billows shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from your use of our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">9. Indemnification</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                You agree to indemnify, defend, and hold harmless Billows, its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses arising out of or in any way connected with your access to or use of our services or violation of these Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">10. Service Modifications and Termination</h2>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">10.1 Service Changes</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We reserve the right to modify, suspend, or discontinue any part of our services at any time, with or without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuance of the service.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">10.2 Account Termination</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We may terminate or suspend your account and access to the service immediately, without prior notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties, or for any other reason.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">11. Dispute Resolution</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Any disputes arising out of or relating to these Terms or our services shall be resolved through binding arbitration in accordance with the rules of the applicable arbitration association, except where prohibited by law.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">12. Governing Law</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Billows operates, without regard to its conflict of law provisions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">13. Changes to Terms</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We reserve the right to modify these Terms at any time. We will notify you of any material changes by posting the new Terms on this page and updating the &quot;Last updated&quot; date. Your continued use of the service after such modifications constitutes your acceptance of the updated Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">14. Contact Information</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                If you have any questions about these Terms and Conditions, please contact us at:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2">
                  <strong>Email:</strong> <a href="mailto:support@billows.com" className="text-primary hover:underline">support@billows.com</a>
                </p>
                <p className="text-gray-700">
                  <strong>Phone:</strong> +234 XXX XXX XXXX
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}


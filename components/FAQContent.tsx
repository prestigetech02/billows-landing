'use client'

import { useState } from 'react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

interface FAQ {
  question: string
  answer: string
}

const faqs: FAQ[] = [
  {
    question: 'Is Billows safe to use?',
    answer: 'Yes! Billows uses bank-level security with 2FA, transaction PINs, and KYC verification. Your money and data are protected with industry-standard encryption.',
  },
  {
    question: 'What bills can I pay with Billows?',
    answer: 'You can pay for airtime, data bundles, electricity, TV subscriptions, and more. We\'re constantly adding new services to make your life easier.',
  },
  {
    question: 'How do I send money internationally?',
    answer: 'Simply select "Remittances" in the app, choose your destination country, enter the amount, and follow the prompts. Your recipient will receive the money quickly and securely.',
  },
  {
    question: 'Are there any hidden fees?',
    answer: 'No hidden fees! All charges are displayed upfront before you complete any transaction. We believe in transparency.',
  },
  {
    question: 'How do I fund my wallet?',
    answer: 'You can fund your wallet using your bank card, bank transfer, or by creating a virtual account. All methods are secure and instant.',
  },
  {
    question: 'Can I use Billows without KYC?',
    answer: 'Basic features are available without KYC, but completing KYC verification unlocks higher transaction limits and additional features like remittances.',
  },
  {
    question: 'How long do transactions take?',
    answer: 'Most transactions are processed instantly. Bill payments, airtime top-ups, and data purchases are completed within seconds. International remittances may take a few minutes to a few hours depending on the destination country.',
  },
  {
    question: 'What currencies does Billows support?',
    answer: 'Billows supports multiple currencies including Nigerian Naira (NGN), Ghanaian Cedi (GHS), and other major currencies for international transfers. You can send and receive money in various currencies.',
  },
  {
    question: 'Is there a mobile app available?',
    answer: 'Yes! Billows is available as a mobile app for both iOS and Android devices. You can download it from the App Store or Google Play Store. The app provides all the features available on the web platform.',
  },
  {
    question: 'What should I do if I forgot my password?',
    answer: 'You can reset your password by clicking "Forgot Password" on the login screen. You\'ll receive a password reset link via email. Follow the instructions to create a new password. If you need additional help, contact our support team.',
  },
]

export default function FAQContent() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary via-primary-light to-white pt-20 sm:pt-24 lg:pt-32 pb-20 sm:pb-24 lg:pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 leading-relaxed">
              Find answers to common questions about Billows and how we can help you manage your finances better.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-20 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Left Column - First 5 FAQs */}
              <div className="space-y-4">
                {faqs.slice(0, 5).map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-primary/50 transition-colors"
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-primary focus:ring-inset"
                      aria-expanded={openIndex === index}
                    >
                      <span className="text-lg font-semibold text-gray-900 pr-4">
                        {faq.question}
                      </span>
                      <ChevronDownIcon
                        className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-200 ${
                          openIndex === index ? 'transform rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="px-6 pb-5 pt-0">
                        <p className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column - Last 5 FAQs */}
              <div className="space-y-4">
                {faqs.slice(5, 10).map((faq, index) => {
                  const actualIndex = index + 5
                  return (
                    <div
                      key={actualIndex}
                      className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-primary/50 transition-colors"
                    >
                      <button
                        onClick={() => toggleFAQ(actualIndex)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-primary focus:ring-inset"
                        aria-expanded={openIndex === actualIndex}
                      >
                        <span className="text-lg font-semibold text-gray-900 pr-4">
                          {faq.question}
                        </span>
                        <ChevronDownIcon
                          className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-200 ${
                            openIndex === actualIndex ? 'transform rotate-180' : ''
                          }`}
                        />
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                          openIndex === actualIndex ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <div className="px-6 pb-5 pt-0">
                          <p className="text-gray-700 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="bg-white pt-12 sm:pt-16 lg:pt-20 pb-20 sm:pb-24 lg:pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-4">
              Still Have Questions?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Can&apos;t find the answer you&apos;re looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="mailto:support@billows.com.ng"
                className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-dark transition-all duration-300 inline-flex items-center justify-center gap-2 min-w-[180px]"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contact Support
              </a>
              <a
                href="tel:+2349069063200"
                className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/5 transition-all duration-300 inline-flex items-center justify-center gap-2 min-w-[180px]"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}


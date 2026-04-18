'use client'

import {
  CreditCardIcon,
  GlobeAltIcon,
  WalletIcon,
  QrCodeIcon,
  SparklesIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline'

interface Feature {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
}

const features: Feature[] = [
  {
    title: 'Pay Bills Instantly',
    description: 'Top up airtime, buy data bundles, pay electricity bills, and subscribe to TV services—all in seconds. No queues, no stress.',
    icon: CreditCardIcon,
  },
  {
    title: 'Send Money Across Borders',
    description: 'Send money to Ghana, Nigeria, and beyond with competitive exchange rates. Fast, secure, and transparent transfers.',
    icon: GlobeAltIcon,
  },
  {
    title: 'Your Digital Wallet',
    description: 'Fund your wallet instantly, track your balance in real-time, and manage your money with ease. Get virtual accounts for seamless transactions.',
    icon: WalletIcon,
  },
  {
    title: 'Pay with a Scan',
    description: 'Generate your QR code or scan to pay. Quick, contactless, and secure payments for businesses and individuals.',
    icon: QrCodeIcon,
  },
  {
    title: 'Your Personal Finance Advisor',
    description: 'Get AI-powered insights into your spending habits, receive personalized financial advice, and make smarter money decisions.',
    icon: SparklesIcon,
  },
  {
    title: 'Track Your Spending',
    description: 'See where your money goes with detailed analytics, spending patterns, and expense forecasts. Take control of your finances.',
    icon: ChartBarIcon,
  },
]

export default function Features() {
  return (
    <section id="features" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Headline */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need, Right at Your Fingertips
          </h2>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card p-6 lg:p-8 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 transition-all duration-300 group relative"
            >
              {/* Icon */}
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-12 h-12 lg:w-14 lg:h-14 text-primary" />
              </div>

              {/* Title */}
              <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


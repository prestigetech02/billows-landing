'use client'

import {
  DevicePhoneMobileIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'

interface Step {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
}

const steps: Step[] = [
  {
    title: 'Download & Sign Up',
    description: 'Download the Billows app from the App Store or Google Play. Create your account in minutes with just your email and phone number.',
    icon: DevicePhoneMobileIcon,
  },
  {
    title: 'Verify & Fund Your Wallet',
    description: 'Complete your KYC verification and fund your wallet using your preferred payment method. It\'s quick and secure.',
    icon: ShieldCheckIcon,
  },
  {
    title: 'Start Using Billows',
    description: 'Pay bills, send money, track your spending, and enjoy all the features Billows has to offer. Welcome to smarter banking!',
    icon: SparklesIcon,
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Headline */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Get Started in 3 Simple Steps
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative text-center"
            >
              {/* Step Number */}
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                    <step.icon className="w-10 h-10 lg:w-12 lg:h-12 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm lg:text-base">
                    {index + 1}
                  </div>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>

              {/* Connector Line (not for last item) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/20 to-transparent">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary/30"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
    </section>
  )
}


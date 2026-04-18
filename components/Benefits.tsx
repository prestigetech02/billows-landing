'use client'

import { useState, useRef, useEffect } from 'react'

interface Feature {
  title: string
  description: string
}

const features: Feature[] = [
  {
    title: 'One App, All Your Needs',
    description: 'Pay bills, send money, manage your wallet, and track spending—all in one powerful app. No need to switch between multiple platforms.',
  },
  {
    title: 'Lightning-Fast Transactions',
    description: 'Complete your payments in seconds. Our platform is built for speed with real-time processing, so you never have to wait.',
  },
  {
    title: 'Bank-Level Security',
    description: 'Your money and data are protected with 2FA, transaction PINs, and KYC verification. We take security seriously.',
  },
  {
    title: 'Transparent Pricing',
    description: 'See exactly what you\'re paying upfront. Clear fees, competitive rates, and no hidden charges or surprises.',
  },
  {
    title: 'Available 24/7',
    description: 'Access your finances anytime, anywhere. No physical branch visits required. Your financial services are always at your fingertips.',
  },
]

export default function Benefits() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const handleScroll = () => {
      const scrollTop = container.scrollTop
      const scrollHeight = container.scrollHeight - container.clientHeight
      const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0
      setScrollProgress(progress)
    }

    container.addEventListener('scroll', handleScroll)
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  // Calculate scrollbar thumb height (approximately 33% of container, represents 3 visible cards out of 5)
  const thumbHeight = 0.33 // 33% of scrollbar height (3 cards visible out of 5 total)
  const thumbTop = scrollProgress * (1 - thumbHeight) // Position based on scroll progress

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Mobile/Tablet: Vertical Layout */}
        <div className="w-full lg:hidden">
          {/* Left Column Content */}
          <div className="mb-12 md:mb-16">
            <p className="text-sm font-medium text-primary mb-2">Why Choose Billows?</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Deliver exceptional financial experiences
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8 max-w-3xl">
              Billows is at our core. By combining cutting-edge technology with user-centric design, we delight your financial journey at every touchpoint. Our solutions guarantee seamless, secure interactions that consistently exceed expectations.
            </p>

            {/* Stats Section */}
            <div className="space-y-6">
              <p className="text-sm font-medium text-gray-700">Up to</p>
              <div className="grid grid-cols-2 gap-6 max-w-md">
                <div>
                  <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary mb-2">70%</div>
                  <p className="text-sm text-gray-600">faster transaction processing</p>
                </div>
                <div>
                  <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary mb-2">30%</div>
                  <p className="text-sm text-gray-600">increase in user satisfaction</p>
                </div>
              </div>
            </div>
          </div>

          {/* Features List with Vertical Line (Mobile) */}
          <div className="relative">
            {/* Vertical Line Container */}
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-300"></div>

            {/* Features */}
            <div className="pl-8 sm:pl-10 space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`rounded-lg p-4 sm:p-5 transition-all duration-300 cursor-pointer ${
                    activeIndex === index
                      ? 'bg-sky-50'
                      : 'bg-white border border-gray-200 hover:bg-sky-50'
                  }`}
                >
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop: Two Column Layout */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-start w-full">
          {/* Left Column - Fixed */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="mb-6">
              <p className="text-sm font-medium text-primary mb-2">Why Choose Billows?</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Deliver exceptional financial experiences
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Billows is at our core. By combining cutting-edge technology with user-centric design, we delight your financial journey at every touchpoint. Our solutions guarantee seamless, secure interactions that consistently exceed expectations.
              </p>
            </div>

            {/* Stats Section */}
            <div className="space-y-6">
              <p className="text-sm font-medium text-gray-700">Up to</p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-5xl lg:text-6xl font-bold text-primary mb-2">70%</div>
                  <p className="text-sm text-gray-600">faster transaction processing</p>
                </div>
                <div>
                  <div className="text-5xl lg:text-6xl font-bold text-primary mb-2">30%</div>
                  <p className="text-sm text-gray-600">increase in user satisfaction</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - New Design with Vertical Line */}
          <div className="lg:flex lg:items-start lg:justify-center">
            <div className="w-full max-w-2xl relative">
              {/* Vertical Scrollbar */}
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-gray-200 rounded-full">
                {/* Scrollbar Thumb (darker section) */}
                <div
                  className="absolute left-0 right-0 bg-primary rounded-full transition-all duration-150"
                  style={{
                    top: `${thumbTop * 100}%`,
                    height: `${thumbHeight * 100}%`,
                  }}
                />
              </div>

              {/* Features List - Scrollable */}
              <div
                ref={scrollContainerRef}
                className="pl-10 lg:pl-12 max-h-[500px] overflow-y-auto space-y-4 pr-4 scrollbar-hide"
                style={{
                  scrollbarWidth: 'none', // Firefox
                  msOverflowStyle: 'none', // IE/Edge
                }}
              >
                {features.map((feature, index) => (
                  <div
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`rounded-lg p-4 lg:p-5 transition-all duration-300 cursor-pointer ${
                      activeIndex === index
                        ? 'bg-sky-50'
                        : 'bg-white border border-gray-200 hover:bg-sky-50'
                    }`}
                  >
                    <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-base text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

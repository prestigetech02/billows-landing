'use client'

import Link from 'next/link'
import Image from 'next/image'

interface HeroProps {
  variant?: 'centered' | 'two-column'
}

export default function Hero({ variant = 'centered' }: HeroProps) {
  if (variant === 'two-column') {
    return (
      <section className="relative min-h-screen flex items-center pt-28 sm:pt-30 lg:pt-40 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Image */}
            <div className="order-2 lg:order-1 relative z-10">
              <div className="relative w-full flex justify-center">
                <Image
                  src="/images/img1.png"
                  alt="Billows Financial App"
                  width={400}
                  height={600}
                  className="w-full h-auto max-w-[280px] sm:max-w-xs md:max-w-sm lg:max-w-sm relative z-10"
                  quality={100}
                  draggable={false}
                  unoptimized
                />
              </div>
            </div>

            {/* Right Column - Text Content */}
            <div className="order-1 lg:order-2 text-center lg:text-left">
              {/* Tagline */}
              <p className="text-sm sm:text-base text-gray-700 font-medium mb-4">
                Financial App built & optimized for Africa
              </p>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Your All-in-One
                <br />
                <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                  Financial Companion
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-10 leading-relaxed">
                Pay bills, send money, manage your finances, and make smarter financial decisions—all in one powerful app.
              </p>

              {/* CTA Button */}
              <div className="flex items-center justify-center lg:justify-start">
                <Link
                  href="#download"
                  className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-medium text-sm hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Download Now - It&apos;s Free
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      </section>
    )
  }

  // Centered variant (default)
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 sm:pt-30 lg:pt-40 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center">
          {/* Tagline */}
          <p className="text-sm sm:text-base text-gray-700 font-medium mb-4">
            Financial App built & optimized for Africa
          </p>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Your All-in-One
            <br />
            <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              Financial Companion
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Pay bills, send money, manage your finances, and make smarter financial decisions—all in one powerful app.
          </p>

          {/* Description */}
          <p className="text-base sm:text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
            Billows makes managing your money simple, secure, and smart. From paying utility bills to sending remittances across borders, we&apos;ve got you covered.
          </p>

          {/* CTA Button */}
          <div className="flex items-center justify-center">
            <Link
              href="#download"
              className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-medium text-sm hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Download Now - It&apos;s Free
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
    </section>
  )
}


'use client'

import Image from 'next/image'

export default function FeaturesHero() {
  return (
    <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 bg-gradient-to-b from-blue-50/50 to-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 1px, rgba(0,0,0,0.03) 1px, rgba(0,0,0,0.03) 2px)',
      }}></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Section - Text Content */}
        <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-full mb-6">
            <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm font-medium text-gray-700">Smart Finance, Smart Living</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-blue-600 mb-6 leading-tight">
            Simplifying payments by African and for Africans
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
            Fintech services leverage technology to enhance financial processes, offering innovative solutions for banking.
          </p>

          {/* CTA Button */}
          <div className="flex items-center justify-center">
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl">
              Download now
            </button>
          </div>
        </div>

        {/* Bottom Section - Hero Image */}
        <div className="relative max-w-4xl mx-auto">
          <Image
            src="/images/hero-img.png"
            alt="Billows App Hero"
            width={1200}
            height={800}
            className="w-full h-auto object-contain mx-auto max-w-2xl"
            priority={true}
          />
        </div>
      </div>
    </section>
  )
}


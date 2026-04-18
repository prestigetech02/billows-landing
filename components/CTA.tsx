'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function CTA() {
  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto bg-primary rounded-2xl lg:rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-light/20 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-dark/20 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          
          <div className="relative z-10 text-center">
          {/* Headline */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Financial Life?
          </h2>

          {/* Description */}
          <p className="text-lg sm:text-xl lg:text-2xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
            Join thousands of users who are already enjoying seamless bill payments, instant remittances, and smart financial management.
          </p>

          {/* App Store Badges */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="#" className="hover:opacity-90 transition-opacity inline-block rounded-lg overflow-hidden">
              <Image
                src="/images/appstore.jpg"
                alt="Download on the App Store"
                width={180}
                height={54}
                className="rounded-lg"
                draggable={false}
                unoptimized
              />
            </Link>
            <Link href="#" className="hover:opacity-90 transition-opacity inline-block rounded-lg overflow-hidden">
              <Image
                src="/images/playstore.png"
                alt="Get it on Google Play"
                width={180}
                height={54}
                className="rounded-lg"
                draggable={false}
                unoptimized
              />
            </Link>
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}


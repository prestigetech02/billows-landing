'use client'

import Image from 'next/image'
import { BuildingOfficeIcon, HeartIcon, LightBulbIcon, ShieldCheckIcon, GlobeAltIcon, UsersIcon } from '@heroicons/react/24/outline'

export default function AboutContent() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="pt-4 sm:pt-6 lg:pt-8 pb-4 sm:pb-6 lg:pb-8 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Rectangular section with curved background */}
            <div className="bg-blue-50 rounded-3xl overflow-hidden pt-6 sm:pt-8 lg:pt-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
                {/* Image on the left */}
                <div className="relative h-[250px] lg:h-[300px] order-2 lg:order-1 overflow-hidden">
                  <Image
                    src="/images/abhero-img.png"
                    alt="Billows App"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
                
                {/* Text on the right */}
                <div className="flex flex-col justify-center p-4 lg:p-6 order-1 lg:order-2">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-600 mb-6 leading-tight">
                    Simplifying payments by African and for Africans
                  </h1>
                  <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                    Fintech services leverage technology to enhance financial processes, offering innovative solutions for banking.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="pt-2 sm:pt-2 lg:pt-2 pb-16 sm:pb-20 lg:pb-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
            {/* Mission */}
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <LightBulbIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">
                To empower Africans with seamless, secure, and accessible financial services that simplify everyday transactions and enable financial growth.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl border border-purple-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                  <GlobeAltIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">
                To become Africa&apos;s leading fintech platform, connecting millions of Africans to financial services that transform how they manage and move money.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Security */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <ShieldCheckIcon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Security First</h3>
              <p className="text-gray-600">
                Your financial data and transactions are protected with bank-level security measures and encryption.
              </p>
            </div>

            {/* Innovation */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <LightBulbIcon className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Innovation</h3>
              <p className="text-gray-600">
                We continuously innovate to bring you cutting-edge financial solutions that make your life easier.
              </p>
            </div>

            {/* User-Centric */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <UsersIcon className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">User-Centric</h3>
              <p className="text-gray-600">
                Every feature we build is designed with you in mind, ensuring an intuitive and seamless experience.
              </p>
            </div>

            {/* Transparency */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <BuildingOfficeIcon className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Transparency</h3>
              <p className="text-gray-600">
                Clear pricing, honest communication, and no hidden fees. What you see is what you get.
              </p>
            </div>

            {/* Integrity */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <HeartIcon className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Integrity</h3>
              <p className="text-gray-600">
                We operate with the highest ethical standards, building trust through honest and reliable service.
              </p>
            </div>

            {/* Accessibility */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <GlobeAltIcon className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Accessibility</h3>
              <p className="text-gray-600">
                Financial services for everyone, regardless of location or background. Banking made simple and accessible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 text-center">
              Our Story
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                Billows was born from a simple observation: financial services in Africa should be as seamless and accessible as they are in other parts of the world. We recognized that millions of Africans face daily challenges with bill payments, money transfers, and financial management.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                Our team of passionate fintech professionals came together with a shared vision: to create a platform that truly understands the African financial landscape and addresses the unique needs of our users. We&apos;ve built Billows from the ground up, incorporating feedback from real users across Nigeria, Ghana, and beyond.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                Today, Billows serves thousands of users who trust us with their daily financial transactions. We&apos;re committed to continuous improvement, innovation, and expanding our services to make financial management easier for every African.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Join Us on This Journey
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Experience the future of African fintech. Download Billows today and discover how we&apos;re making financial services simpler, faster, and more accessible.
            </p>
            <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl">
              Download now
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}


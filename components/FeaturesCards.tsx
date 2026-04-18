'use client'

import Image from 'next/image'

interface CardData {
  title: string
  description: string
  cardTitle: string
  imageSrc: string
  imageAlt: string
  cardType?: 'payment' | 'savings' | 'statistic' // Optional, for backward compatibility
}

const features: CardData[] = [
  {
    title: 'Facilitate Financial Services',
    description: 'Consequat curae neque amet auctor, sed fames sem tristique, nullam nisi maecenas.',
    cardTitle: 'Payment',
    imageSrc: '/images/payment-card.png',
    imageAlt: 'Payment Card',
    cardType: 'payment',
  },
  {
    title: 'Fintech as an Alternative Investment Tool',
    description: 'Consequat curae neque amet auctor, sed fames sem tristique, nullam nisi maecenas.',
    cardTitle: 'My Savings',
    imageSrc: '/images/payment-card.png',
    imageAlt: 'Savings Card',
    cardType: 'savings',
  },
  {
    title: 'Financial Transaction Become Easier',
    description: 'Consequat curae neque amet auctor, sed fames sem tristique, nullam nisi maecenas.',
    cardTitle: 'Statistic',
    imageSrc: '/images/payment-card.png',
    imageAlt: 'Statistic Card',
    cardType: 'statistic',
  },
]

function PaymentCard() {
  return (
      <div className="space-y-4">
        {/* Date Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm font-semibold text-orange-600">20 february, 2022</span>
          </div>
        </div>

        {/* Transaction Items */}
        <div className="space-y-3">
          {/* Figma Transaction */}
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">F</span>
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">Figma</h4>
              <p className="text-sm text-gray-600">Subscribe</p>
            </div>
            <span className="text-gray-900 font-semibold">-$45</span>
          </div>

          {/* Spotify Transaction */}
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-green-500 text-xs font-bold">S</span>
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">Spotify</h4>
              <p className="text-sm text-gray-600">Subscribe</p>
            </div>
            <span className="text-gray-900 font-semibold">-$8</span>
          </div>

          {/* Airbnb Transaction */}
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">A</span>
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">Airbnb</h4>
              <p className="text-sm text-gray-600">Rent room</p>
            </div>
            <span className="text-gray-900 font-semibold">-$64</span>
          </div>
        </div>
      </div>
  )
}

function SavingsCard() {
  return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </div>

        {/* Investment Items */}
        <div className="space-y-4">
          {/* Investment */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xl font-bold">$</span>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">Investment</h4>
                <p className="text-xl font-bold text-gray-900">$2,500.02</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">2 months income 50%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gray-800 h-2 rounded-full" style={{ width: '50%' }}></div>
              </div>
            </div>
          </div>

          {/* Mutual Funds */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">Mutualan funds</h4>
                <p className="text-xl font-bold text-gray-900">$2,830.00</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Income 1 year 70%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gray-800 h-2 rounded-full" style={{ width: '70%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

function StatisticCard() {
  return (
      <div className="space-y-4">
        {/* Header with View Report Button */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Statistic</h3>
          <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
            View Report
          </button>
        </div>

        {/* Date Range */}
        <p className="text-sm text-gray-600 mb-6">From 7-18 Dec, 2021</p>

        {/* Donut Chart Visualization */}
        <div className="flex items-center gap-6">
          {/* Donut Chart Placeholder */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
              {/* Investment - Orange - 40% */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#f97316"
                strokeWidth="20"
                strokeDasharray={`${40 * 2 * Math.PI * 0.4} ${40 * 2 * Math.PI}`}
                strokeDashoffset="0"
              />
              {/* Food & Drink - Black - 28% */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#000000"
                strokeWidth="20"
                strokeDasharray={`${40 * 2 * Math.PI * 0.28} ${40 * 2 * Math.PI}`}
                strokeDashoffset={`-${40 * 2 * Math.PI * 0.4}`}
              />
              {/* Shopping - Gray - 32% */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#d1d5db"
                strokeWidth="20"
                strokeDasharray={`${40 * 2 * Math.PI * 0.32} ${40 * 2 * Math.PI}`}
                strokeDashoffset={`-${40 * 2 * Math.PI * 0.68}`}
              />
            </svg>
          </div>

          {/* Legend */}
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Investment</span>
                  <span className="text-sm font-semibold text-gray-900">40%</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-black"></div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Food & Drink</span>
                  <span className="text-sm font-semibold text-gray-900">28%</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-300"></div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Shopping</span>
                  <span className="text-sm font-semibold text-gray-900">32%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

export default function FeaturesCards() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col mx-4 sm:mx-0">
              {/* Card with title, description, and content inside */}
              <div className="flex-1 bg-gray-200 p-6 rounded-[40px] flex flex-col">
                {/* Title */}
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h2>
                
                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-6">
                  {feature.description}
                </p>

                {/* Image - Centered, extends to bottom of card */}
                {feature.imageSrc ? (
                  <div className="flex-1 relative w-full -mb-6 mt-auto flex items-center justify-center px-6">
                    <Image
                      src={feature.imageSrc}
                      alt={feature.imageAlt}
                      width={800}
                      height={600}
                      className="w-full h-auto object-contain"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                ) : (
                  /* Fallback to custom components if no image is provided */
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      {feature.cardTitle}
                    </h3>
                    {feature.cardType === 'payment' && <PaymentCard />}
                    {feature.cardType === 'savings' && <SavingsCard />}
                    {feature.cardType === 'statistic' && <StatisticCard />}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


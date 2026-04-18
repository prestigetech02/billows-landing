'use client'

import Image from 'next/image'
import { ReactElement } from 'react'

interface FeatureSectionProps {
  title: string
  description: string
  imageSrc: string
  imageAlt: string
  iconList: { icon: string | ReactElement; text: string }[]
  reverse?: boolean
}

export default function FeatureSection({
  title,
  description,
  imageSrc,
  imageAlt,
  iconList,
  reverse = false,
}: FeatureSectionProps) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div className={reverse ? 'lg:order-2' : 'lg:order-1'}>
            <div className="relative">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={800}
                height={600}
                className="w-full h-auto object-contain lg:max-w-sm lg:mx-auto"
                priority={false}
              />
            </div>
          </div>

          {/* Text Column */}
          <div className={reverse ? 'lg:order-1' : 'lg:order-2'}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              {title}
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
              {description}
            </p>

            {/* Icon List */}
            <div className="space-y-4">
              {iconList.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mt-0.5">
                    {typeof item.icon === 'string' ? (
                      <span className="text-primary font-semibold text-sm">{item.icon}</span>
                    ) : (
                      <div className="text-primary w-5 h-5">
                        {item.icon}
                      </div>
                    )}
                  </div>
                  <p className="text-gray-700 leading-relaxed flex-1">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


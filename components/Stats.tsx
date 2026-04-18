'use client'

import { useEffect, useRef, useState } from 'react'

interface Stat {
  value: number
  label: string
  suffix?: string
  prefix?: string
  duration?: number
}

const stats: Stat[] = [
  {
    value: 5,
    label: 'Active Users',
    suffix: 'k+',
    duration: 2000,
  },
  {
    value: 2,
    label: 'Processed in Transactions',
    prefix: '₦',
    suffix: 'B+',
    duration: 2000,
  },
  {
    value: 99.9,
    label: 'Uptime',
    suffix: '%',
    duration: 2000,
  },
  {
    value: 4.8,
    label: 'App Rating',
    suffix: '/5',
    duration: 2000,
  },
]

export default function Stats() {
  const [countedValues, setCountedValues] = useState<number[]>(stats.map(() => 0))
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            setIsVisible(true)
            hasAnimated.current = true

            // Animate each stat
            stats.forEach((stat, index) => {
              const duration = stat.duration || 2000
              const startTime = Date.now()
              const startValue = 0
              const endValue = stat.value

              const animate = () => {
                const now = Date.now()
                const elapsed = now - startTime
                const progress = Math.min(elapsed / duration, 1)

                // Easing function for smooth animation
                const easeOutQuart = 1 - Math.pow(1 - progress, 4)

                const currentValue = startValue + (endValue - startValue) * easeOutQuart

                setCountedValues((prev) => {
                  const newValues = [...prev]
                  newValues[index] = currentValue
                  return newValues
                })

                if (progress < 1) {
                  requestAnimationFrame(animate)
                }
              }

              requestAnimationFrame(animate)
            })
          }
        })
      },
      { threshold: 0.2 }
    )

    const currentSection = sectionRef.current
    if (currentSection) {
      observer.observe(currentSection)
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection)
      }
    }
  }, [])

  const formatValue = (value: number, stat: Stat): string => {
    if (stat.suffix === 'B+') {
      return value.toFixed(1)
    }
    if (stat.suffix === '%') {
      return value.toFixed(1)
    }
    if (stat.suffix === '/5') {
      return value.toFixed(1)
    }
    return Math.floor(value).toLocaleString()
  }

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join the growing community of users who trust Billows for their financial needs
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 lg:p-8 shadow-sm text-center border border-gray-200"
            >
              <div className="mb-2">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
                  {stat.prefix}
                  {formatValue(countedValues[index], stat)}
                  {stat.suffix}
                </span>
              </div>
              <p className="text-sm sm:text-base text-gray-600 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


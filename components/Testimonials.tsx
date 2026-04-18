'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'

interface Agent {
  name: string
  role: string
  info: string
  image: string
}

const agents: Agent[] = [
  {
    name: 'Melanie L.',
    role: 'Customer service agent',
    info: 'Unsecured loans are monetary loans that are not secured against the borrower\'s assets.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=faces',
  },
  {
    name: 'Louis Jabeth',
    role: 'Customer service agent',
    info: 'Interest rates on unsecured loans are nearly always higher than for secured loans.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=faces',
  },
  {
    name: 'Robin Doe',
    role: 'Customer service agent',
    info: 'A concessional loan, sometimes called a "soft loan", is granted on terms substantially.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=faces',
  },
  {
    name: 'Sarah K.',
    role: 'Customer service agent',
    info: 'Billows has made paying my bills so much easier. I can top up my data, pay electricity, and send money to my family in Ghana—all from one app!',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=faces',
  },
  {
    name: 'Michael T.',
    role: 'Customer service agent',
    info: 'The AI financial planner is amazing! It helped me understand my spending patterns and save more money.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces',
  },
]

export default function Testimonials() {
  const [isPaused, setIsPaused] = useState(false)
  const [cardsToShow, setCardsToShow] = useState(3)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Create infinite loop by duplicating agents - need enough duplicates for seamless loop
  // We duplicate twice so when first set scrolls out, second set is ready
  const duplicatedAgents = [...agents, ...agents]

  // Determine cards to show based on screen size
  useEffect(() => {
    const updateCardsToShow = () => {
      setCardsToShow(window.innerWidth < 768 ? 1 : 3)
    }

    updateCardsToShow()
    window.addEventListener('resize', updateCardsToShow)
    return () => window.removeEventListener('resize', updateCardsToShow)
  }, [])

  const handleMouseEnter = () => {
    setIsPaused(true)
  }

  const handleMouseLeave = () => {
    setIsPaused(false)
  }

  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            We are here to help
          </h2>
          <p className="text-lg text-gray-600">
            Know about our clients, we are a worldwide corporate brand
          </p>
        </div>

        {/* Cards Container */}
        <div 
          className="relative max-w-6xl mx-auto"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Light Purple Background */}
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 lg:p-8 overflow-hidden">
            {/* Horizontal Scrolling Cards Container */}
            <div className="relative overflow-hidden max-w-full">
              <div 
                ref={scrollRef}
                className={`flex gap-6 lg:gap-8 testimonials-scroll ${isPaused ? 'paused' : ''}`}
                style={{ 
                  width: 'max-content',
                  willChange: 'transform'
                }}
              >
                {/* First set of cards */}
                {duplicatedAgents.map((agent, index) => (
                  <div
                    key={`agent-1-${index}`}
                    className="bg-white rounded-xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex-shrink-0"
                    style={{ 
                      width: cardsToShow === 1 ? '320px' : '400px'
                    }}
                  >
                    {/* Profile Picture */}
                    <div className="mb-4 flex justify-center">
                      <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full border-4 border-white shadow-md overflow-hidden">
                        <Image
                          src={agent.image}
                          alt={agent.name}
                          width={96}
                          height={96}
                          className="w-full h-full object-cover"
                          draggable={false}
                          unoptimized
                        />
                      </div>
                    </div>

                    {/* Name */}
                    <h3 className="text-lg lg:text-xl font-bold text-gray-900 text-center mb-2">
                      {agent.name}
                    </h3>

                    {/* Role */}
                    <p className="text-sm text-gray-600 text-center mb-4">
                      {agent.role}
                    </p>

                    {/* Informational Text */}
                    <p className="text-sm lg:text-base text-gray-700 text-center leading-relaxed">
                      {agent.info}
                    </p>
                  </div>
                ))}
                {/* Second set of cards for seamless loop */}
                {duplicatedAgents.map((agent, index) => (
                  <div
                    key={`agent-2-${index}`}
                    className="bg-white rounded-xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300 flex-shrink-0"
                    style={{ 
                      width: cardsToShow === 1 ? '320px' : '400px'
                    }}
                  >
                    {/* Profile Picture */}
                    <div className="mb-4 flex justify-center">
                      <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full border-4 border-white shadow-md overflow-hidden">
                        <Image
                          src={agent.image}
                          alt={agent.name}
                          width={96}
                          height={96}
                          className="w-full h-full object-cover"
                          draggable={false}
                          unoptimized
                        />
                      </div>
                    </div>

                    {/* Name */}
                    <h3 className="text-lg lg:text-xl font-bold text-gray-900 text-center mb-2">
                      {agent.name}
                    </h3>

                    {/* Role */}
                    <p className="text-sm text-gray-600 text-center mb-4">
                      {agent.role}
                    </p>

                    {/* Informational Text */}
                    <p className="text-sm lg:text-base text-gray-700 text-center leading-relaxed">
                      {agent.info}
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

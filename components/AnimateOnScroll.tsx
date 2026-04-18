'use client'

import { useEffect, useRef, useState, ReactNode } from 'react'

interface AnimateOnScrollProps {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade'
  className?: string
}

export default function AnimateOnScroll({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}: AnimateOnScrollProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Unobserve after animation triggers to prevent re-triggering
          if (ref.current) {
            observer.unobserve(ref.current)
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  const getAnimationClasses = () => {
    const baseClasses = 'transition-all duration-700 ease-out'

    if (!isVisible) {
      switch (direction) {
        case 'up':
          return `${baseClasses} opacity-0 translate-y-8`
        case 'down':
          return `${baseClasses} opacity-0 -translate-y-8`
        case 'left':
          return `${baseClasses} opacity-0 translate-x-8`
        case 'right':
          return `${baseClasses} opacity-0 -translate-x-8`
        case 'fade':
          return `${baseClasses} opacity-0`
        default:
          return `${baseClasses} opacity-0 translate-y-8`
      }
    }

    switch (direction) {
      case 'up':
        return `${baseClasses} opacity-100 translate-y-0`
      case 'down':
        return `${baseClasses} opacity-100 translate-y-0`
      case 'left':
        return `${baseClasses} opacity-100 translate-x-0`
      case 'right':
        return `${baseClasses} opacity-100 translate-x-0`
      case 'fade':
        return `${baseClasses} opacity-100`
      default:
        return `${baseClasses} opacity-100 translate-y-0`
    }
  }

  return (
    <div 
      ref={ref} 
      className={`${getAnimationClasses()} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}


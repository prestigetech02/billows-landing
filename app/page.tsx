import dynamic from 'next/dynamic'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import AnimateOnScroll from '@/components/AnimateOnScroll'

// Lazy load heavy components for faster initial page load
const Benefits = dynamic(() => import('@/components/Benefits'), {
  loading: () => <div className="min-h-[400px]" />,
})
const HowItWorks = dynamic(() => import('@/components/HowItWorks'), {
  loading: () => <div className="min-h-[400px]" />,
})
const Testimonials = dynamic(() => import('@/components/Testimonials'), {
  loading: () => <div className="min-h-[400px]" />,
})
const Stats = dynamic(() => import('@/components/Stats'), {
  loading: () => <div className="min-h-[300px]" />,
})
const CTA = dynamic(() => import('@/components/CTA'), {
  loading: () => <div className="min-h-[300px]" />,
})

export const metadata = {
  alternates: {
    canonical: 'https://billows.com.ng',
  },
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <StructuredData />
      <Header />
      <Hero variant="two-column" />
      <AnimateOnScroll direction="up" delay={0}>
        <Features />
      </AnimateOnScroll>
      <AnimateOnScroll direction="up" delay={100}>
        <Benefits />
      </AnimateOnScroll>
      <AnimateOnScroll direction="up" delay={100}>
        <HowItWorks />
      </AnimateOnScroll>
      <AnimateOnScroll direction="up" delay={100}>
        <Testimonials />
      </AnimateOnScroll>
      <AnimateOnScroll direction="up" delay={100}>
        <Stats />
      </AnimateOnScroll>
      <AnimateOnScroll direction="fade" delay={100}>
        <CTA />
      </AnimateOnScroll>
      <Footer />
    </main>
  )
}


import dynamic from 'next/dynamic'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FeaturesHero from '@/components/FeaturesHero'
import FeaturesCards from '@/components/FeaturesCards'
import FeatureSection from '@/components/FeatureSection'
import {
  ChatBubbleLeftRightIcon,
  BanknotesIcon,
  ChartBarIcon,
  ClockIcon,
  AtSymbolIcon,
  ShieldCheckIcon,
  BoltIcon,
  WalletIcon,
  UsersIcon,
  CurrencyDollarIcon,
  EyeIcon,
  CheckCircleIcon,
  GlobeAltIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/react/24/outline'

export const metadata = {
  title: 'Features - Billows',
  description: 'Discover all the powerful features that make Billows your all-in-one financial companion.',
}

export default function FeaturesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <FeaturesHero />
      <FeaturesCards />
      <FeatureSection
        title="Pay4Me"
        description="Request payments from friends, family, or clients with ease. Send payment requests via multiple channels and track payments in real-time."
        imageSrc="/images/phone-image.png"
        imageAlt="Pay4Me Feature"
        iconList={[
          { icon: <ChatBubbleLeftRightIcon className="w-5 h-5" />, text: 'Request payments via WhatsApp, SMS, email' },
          { icon: <BanknotesIcon className="w-5 h-5" />, text: 'Custom or flexible payment amounts' },
          { icon: <ChartBarIcon className="w-5 h-5" />, text: 'Real-time payment tracking' },
          { icon: <ClockIcon className="w-5 h-5" />, text: 'Set expiration times for requests' },
        ]}
        reverse={false}
      />
      <FeatureSection
        title="Pay with Billows Tag"
        description="Send money instantly using just a username. No bank details needed—just use @username to transfer funds directly to other Billows users."
        imageSrc="/images/list-image.png"
        imageAlt="Pay with Billows Tag Feature"
        iconList={[
          { icon: <AtSymbolIcon className="w-5 h-5" />, text: 'Send money using @username' },
          { icon: <ShieldCheckIcon className="w-5 h-5" />, text: 'No bank details required' },
          { icon: <BoltIcon className="w-5 h-5" />, text: 'Instant transfers' },
          { icon: <WalletIcon className="w-5 h-5" />, text: 'Free wallet-to-wallet transfers' },
        ]}
        reverse={true}
      />
      <FeatureSection
        title="Split Bills"
        description="Split expenses with friends, family, or colleagues effortlessly. Perfect for group meals, shared bills, or collaborative purchases."
        imageSrc="/images/split-bill.png"
        imageAlt="Split Bills Feature"
        iconList={[
          { icon: <UsersIcon className="w-5 h-5" />, text: 'Split bills among multiple people' },
          { icon: <CurrencyDollarIcon className="w-5 h-5" />, text: 'Set target amounts to collect' },
          { icon: <EyeIcon className="w-5 h-5" />, text: 'Track contributions in real-time' },
          { icon: <CheckCircleIcon className="w-5 h-5" />, text: 'Automatic completion when target reached' },
        ]}
        reverse={false}
      />
      <FeatureSection
        title="Remittance"
        description="Send money across borders with competitive exchange rates. Fast, secure, and transparent international transfers to Ghana, Nigeria, and beyond."
        imageSrc="/images/int-trans.png"
        imageAlt="Remittance Feature"
        iconList={[
          { icon: <GlobeAltIcon className="w-5 h-5" />, text: 'Send to multiple countries' },
          { icon: <ArrowTrendingUpIcon className="w-5 h-5" />, text: 'Competitive exchange rates' },
          { icon: <BoltIcon className="w-5 h-5" />, text: 'Fast and secure transfers' },
          { icon: <ChartBarIcon className="w-5 h-5" />, text: 'Real-time transaction tracking' },
        ]}
        reverse={true}
      />
      <Footer />
    </main>
  )
}


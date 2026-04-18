export default function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Billows',
    description: 'Your all-in-one financial app for bill payments, remittances, and smart money management',
    url: 'https://billows.com.ng',
    logo: 'https://billows.com.ng/images/billows_logo_white.png',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+234-906-906-3200',
      contactType: 'Customer Service',
      email: 'support@billows.com.ng',
      areaServed: ['NG', 'GH'],
      availableLanguage: ['en'],
    },
    sameAs: [
      'https://www.facebook.com/billows',
      'https://www.twitter.com/billows',
      'https://www.instagram.com/billows',
      'https://www.linkedin.com/company/billows',
    ],
  }

  const webApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Billows',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Android, iOS',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'NGN',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '50000',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema) }}
      />
    </>
  )
}


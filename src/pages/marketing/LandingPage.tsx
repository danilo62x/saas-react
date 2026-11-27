import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { type BillingCycle } from '@/data/mock'
import Hero from '@/components/marketing/Hero'
import LogosStrip from '@/components/marketing/LogosStrip'
import FeaturesGrid from '@/components/marketing/FeaturesGrid'
import HowItWorks from '@/components/marketing/HowItWorks'
import StatsBand from '@/components/marketing/StatsBand'
import Testimonials from '@/components/marketing/Testimonials'
import PricingToggle from '@/components/marketing/PricingToggle'
import PricingTable from '@/components/marketing/PricingTable'
import FaqSection from '@/components/marketing/FaqSection'
import CtaSection from '@/components/marketing/CtaSection'

export default function LandingPage() {
  const { t } = useTranslation()
  usePageTitle()
  const [cycle, setCycle] = useState<BillingCycle>('monthly')

  return (
    <>
      <Hero />
      <LogosStrip />
      <FeaturesGrid />
      <HowItWorks />
      <StatsBand />
      <Testimonials />

      <section className="border-t border-themed bg-card-bg surface-card">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-heading sm:text-4xl">{t('marketing.pricingPreview.title')}</h2>
            <p className="mt-4 text-muted">{t('marketing.pricingPreview.subtitle')}</p>
          </div>
          <div className="mt-8">
            <PricingToggle cycle={cycle} onChange={setCycle} />
          </div>
          <div className="mt-10">
            <PricingTable cycle={cycle} />
          </div>
          <div className="mt-10 text-center">
            <Link to="/precos" className="text-sm font-medium text-brand-500 hover:text-brand-600">
              {t('marketing.pricingPreview.viewFull')} →
            </Link>
          </div>
        </div>
      </section>

      <FaqSection title={t('marketing.faqTitle')} prefix="marketing.faq" count={4} />
      <CtaSection />
    </>
  )
}

'use client'

import { useTranslations } from 'next-intl'
import { ArrowRight, Phone } from 'lucide-react'
import { Link } from '@/i18n/navigation'

export default function CtaBanner() {
  const t = useTranslations('cta_banner')

  return (
    <section className="bg-[#fbf8ec] py-6 sm:py-8 lg:py-10">
      <div className="container-custom flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="border-l-[3px] border-gold-500 pl-3.5 sm:pl-4">
          <h2 className="break-keep text-2xl font-bold leading-tight text-[#151a19] lg:text-3xl">{t('title')}</h2>
          <p className="mt-2 break-keep text-sm leading-6 text-[#505b57] sm:text-base">{t('subtitle')}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="btn-primary"
          >
            {t('cta')}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="tel:1555-3534"
            className="btn-secondary"
          >
            <Phone className="h-4 w-4" />
            1555-3534
          </a>
        </div>
      </div>
    </section>
  )
}

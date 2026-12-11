'use client'

import { useTranslations } from 'next-intl'
import { Mail } from 'lucide-react'
import { Link } from '@/i18n/navigation'

export default function CtaBanner() {
  const t = useTranslations('cta_banner')

  return (
    <section className="bg-[#eef3f0] py-7 sm:py-9 lg:py-12">
      <div className="container-custom flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div>
          <h2 className="break-keep text-2xl font-bold leading-tight text-[#151a19] lg:text-3xl">{t('title')}</h2>
          <p className="mt-2 break-keep text-sm leading-6 text-[#505b57] sm:text-base">{t('subtitle')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href="/contact"
            className="btn-primary"
          >
            <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
            {t('cta')}
          </Link>
          <a
            href="mailto:support@waterbee.co.kr"
            className="contact-email inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
          >
            support@waterbee.co.kr
          </a>
        </div>
      </div>
    </section>
  )
}

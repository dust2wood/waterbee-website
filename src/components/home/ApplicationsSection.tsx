'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'

export default function ApplicationsSection() {
  const t = useTranslations('applications')

  return (
    <section className="site-band">
      <div className="container-custom grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
        <div>
          <div className="max-w-xl">
            <div className="page-kicker">{t('badge')} · WB-FD</div>
            <h2 className="page-title">{t('title')}</h2>
            <p className="mt-2 break-keep text-sm leading-6 text-[#505b57] sm:text-base">{t('subtitle')}</p>

            <ol className="mt-4 border-t border-[#c6ceca] sm:mt-5">
              {[0, 1, 2].map((index) => (
                <li key={index} className="grid grid-cols-[24px_minmax(0,1fr)] gap-x-2.5 border-b border-[#dce1de] py-2.5 sm:py-3">
                  <span aria-hidden="true" className="pt-0.5 text-xs font-semibold text-[#695a1b]">0{index + 1}</span>
                  <h3 className="text-sm font-semibold">{t(`items.${index}.title`)}</h3>
                  <p className="col-start-2 mt-0.5 break-keep text-sm leading-5 text-[#505b57]">{t(`items.${index}.description`)}</p>
                </li>
              ))}
            </ol>

            <Link
              href="/products/filter-drain"
              className="btn-primary mt-5"
            >
              {t('cta')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-sm sm:aspect-[16/10]">
          <Image
            src="/images/installations/filter-drain-cheonan-20260917.webp"
            alt={t('installationAlt')}
            fill
            className="object-cover"
            sizes="(max-width: 1023px) 95vw, 46vw"
          />
        </div>
      </div>
    </section>
  )
}

'use client'

import { useTranslations } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'

export default function TechFeatures() {
  const t = useTranslations('tech_features')
  const items = [0, 1, 2].map((index) => ({
    tag: t(`items.${index}.tag`),
    title: t(`items.${index}.title`),
    description: t(`items.${index}.description`),
  }))

  return (
    <section className="site-band">
      <div className="container-custom">
        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.5fr] lg:items-start lg:gap-12">
          <div>
            <div className="page-kicker">{t('badge')}</div>
            <h2 className="page-title whitespace-pre-line">{t('title')}</h2>
            <p className="mt-2 max-w-md break-keep text-sm leading-6 text-[#505b57] sm:text-base">{t('subtitle')}</p>
            <Link
              href="/technology"
              className="tech-link mt-1"
            >
              {t('cta')}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid border-y border-[#c6ceca] sm:grid-cols-3">
            {items.map((item, index) => (
              <article
                key={item.title}
                className="border-b border-[#dce1de] py-3.5 last:border-b-0 sm:border-b-0 sm:border-r sm:px-4 sm:py-5 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase text-[#695a1b]">{item.tag}</span>
                  <span className="text-xs tabular-nums text-[#596361]">0{index + 1}</span>
                </div>
                <h3 className="mt-2 break-keep text-lg font-semibold leading-6 text-[#171c1b]">{item.title}</h3>
                <p className="mt-1.5 break-keep text-sm leading-6 text-[#505b57]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

export default function TechFeatures() {
  const t = useTranslations('tech_features')
  const items = [0, 1, 2].map((index) => ({
    tag: t(`items.${index}.tag`),
    title: t(`items.${index}.title`),
    description: t(`items.${index}.description`),
  }))

  return (
    <section className="bg-[#eef3f0] py-7 sm:py-10 lg:py-12">
      <div className="container-custom">
        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.5fr] lg:items-start lg:gap-12">
          <div>
            <div className="page-kicker">{t('badge')}</div>
            <h2 className="page-title whitespace-pre-line">{t('title')}</h2>
            <p className="mt-2 max-w-md break-keep text-sm leading-6 text-[#505b57] sm:text-base">{t('subtitle')}</p>
            <Link
              href="/technology"
              className="tech-link link-label mt-1"
            >
              {t('cta')}
            </Link>
          </div>

          <div className="grid divide-y divide-[#cbd7d0] sm:grid-cols-3 sm:gap-6 sm:divide-y-0">
            {items.map((item) => (
              <article
                key={item.title}
                className="py-4 sm:py-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase text-[#695a1b]">{item.tag}</span>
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

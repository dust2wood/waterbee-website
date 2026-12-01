import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { ArrowRight, BadgeCheck, Building2, ExternalLink, FileCheck2 } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import JsonLd from '@/components/seo/JsonLd'
import { getCompanyProfile, getPatentRecordUrl } from '@/lib/companyProfile'
import { createPageMetadata, siteIdentity } from '@/lib/seo'
import { aboutPageJsonLd, breadcrumbJsonLd } from '@/lib/structuredData'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return createPageMetadata({
    locale,
    path: '/about',
    title: locale === 'ko' ? '회사 연혁·특허·인증' : 'Company History, Patents & Certifications',
    description:
      locale === 'ko'
        ? '주식회사 워터비의 회사 연혁, 수질계측기 형식승인, 기업·제품 인증, 등록특허와 출원 현황을 소개합니다.'
        : 'Explore Waterbee’s company history, instrument type approvals, certifications, registered patents and pending application.',
    keywords:
      locale === 'ko'
        ? ['워터비 회사 연혁', '워터비 특허', '수질계측기 형식승인', '벤처기업 확인', '수질계측 인증']
        : ['Waterbee company history', 'Waterbee patents', 'water instrument type approval', 'venture company certification'],
  })
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const isKo = locale === 'ko'
  const copy = getCompanyProfile(locale)

  const companyInfo = [
    [isKo ? '회사명' : 'Company', isKo ? siteIdentity.legalName : 'Waterbee Co., Ltd.'],
    [isKo ? '사업자등록번호' : 'Business registration no.', siteIdentity.businessNumber],
    [isKo ? '법인등록번호' : 'Corporate registration no.', siteIdentity.corporationNumber],
    [isKo ? '대표이사' : 'CEO', isKo ? siteIdentity.representativeKo : 'Hojung Son'],
    [isKo ? '주소' : 'Address', isKo ? siteIdentity.addressKo : siteIdentity.addressEn],
    [isKo ? '대표전화' : 'Phone', siteIdentity.telephone],
    [isKo ? '기업 문의' : 'General inquiries', siteIdentity.generalEmail],
    [isKo ? '고객지원' : 'Customer support', siteIdentity.email],
  ]

  return (
    <div className="min-h-screen bg-white pt-16 lg:pt-20">
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: isKo ? '홈' : 'Home' },
          { name: isKo ? '회사소개' : 'About', path: '/about' },
        ])}
      />
      <JsonLd data={aboutPageJsonLd(locale)} />

      <section className="page-intro">
        <div className="container-custom grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-10">
          <div>
            <div className="page-kicker">{copy.hero.eyebrow}</div>
            <h1 className="page-title max-w-3xl">{copy.hero.title}</h1>
            <p className="tech-intro">{copy.hero.intro}</p>
          </div>

          <dl className="grid grid-cols-3 border-y border-[#9fa8a5]">
            {copy.hero.metrics.map(([value, label]) => (
              <div key={label} className="flex min-w-0 flex-col justify-between border-r border-[#dce1de] px-1 py-3 text-center last:border-r-0 sm:px-5">
                <dt className="break-keep text-xs leading-5 text-[#505b57]">{label}</dt>
                <dd className="mt-1 text-xs font-bold tabular-nums text-[#202725] sm:text-base lg:text-xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="site-band">
        <div className="container-custom grid gap-4 lg:grid-cols-[0.75fr_1.25fr] lg:gap-10">
          <div>
            <div className="page-kicker">{copy.identity.eyebrow}</div>
            <h2 className="max-w-lg break-keep text-2xl font-bold leading-tight lg:text-3xl">{copy.identity.title}</h2>
            <p className="tech-intro">{copy.identity.intro}</p>
          </div>

          <div className="border-t border-[#9fa8a5]">
            <div className="grid items-baseline gap-2 border-b border-[#dce1de] py-3.5 sm:grid-cols-[100px_1fr]">
              <div className="text-xs font-bold uppercase text-[#8c7200]">{copy.identity.missionLabel}</div>
              <div className="break-keep text-base font-semibold leading-6 text-[#202725]">{copy.identity.mission}</div>
            </div>
            <div className="grid items-baseline gap-2 border-b border-[#dce1de] py-3.5 sm:grid-cols-[100px_1fr]">
              <div className="text-xs font-bold uppercase text-[#8c7200]">{copy.identity.visionLabel}</div>
              <div className="break-keep text-base font-semibold leading-6 text-[#202725]">{copy.identity.vision}</div>
            </div>
          </div>
        </div>
      </section>

      <section id="history" className="site-band scroll-mt-24">
        <div className="container-custom">
          <div className="grid gap-3 border-b border-[#c6ceca] pb-5 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#695a1b]">
                <Building2 className="h-4 w-4" />
                {copy.history.eyebrow}
              </div>
              <h2 className="mt-2 break-keep text-2xl font-bold text-[#151a19] lg:text-3xl">{copy.history.title}</h2>
            </div>
            <p className="max-w-2xl break-keep text-sm leading-6 text-[#505b57]">{copy.history.intro}</p>
          </div>

          <div>
            {copy.history.items.map(([year, events]) => (
              <div key={year} className="grid gap-2 border-b border-[#dce1de] py-4 md:grid-cols-[145px_1fr]">
                <div className="text-2xl font-bold text-[#202725]">{year}</div>
                <ul className="space-y-1.5 text-sm leading-6 text-[#505b57]">
                  {events.map((event) => (
                    <li key={event} className="flex gap-3">
                      <span aria-hidden="true" className="mt-3 h-1 w-1 shrink-0 rounded-full bg-[#8c7200]" />
                      <span className="break-keep">{event}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="patents" className="site-band scroll-mt-24">
        <div className="container-custom">
          <div className="grid gap-3 border-b border-[#c6ceca] pb-5 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#695a1b]">
                <FileCheck2 className="h-4 w-4" />
                {copy.patents.eyebrow}
              </div>
              <h2 className="mt-2 max-w-lg break-keep text-2xl font-bold leading-tight lg:text-3xl">{copy.patents.title}</h2>
            </div>
            <p className="max-w-2xl break-keep text-sm leading-6 text-[#505b57]">{copy.patents.intro}</p>
          </div>

          <div className="pt-4">
            <h3 className="text-sm font-semibold">{copy.patents.registeredLabel}</h3>
            <div className="mt-2 border-t border-[#dce1de]">
              {copy.patents.registered.map((patent) => (
                <article key={patent.number} className="grid gap-1.5 border-b border-[#dce1de] py-3 md:grid-cols-[150px_1fr_150px] md:gap-6">
                  <div className="text-sm font-semibold text-[#695a1b]">{patent.number}</div>
                  <div>
                    <h4 className="break-keep text-sm font-semibold leading-6 sm:text-base">{patent.title}</h4>
                    <p className="mt-1 break-keep text-xs leading-5 text-[#505b57]">{patent.ownership}</p>
                    <a
                      href={getPatentRecordUrl(patent.number, locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex min-h-8 items-center gap-1 text-xs font-semibold text-[#695a1b] hover:underline"
                    >
                      {isKo ? '공개 특허 원문' : 'Public patent record'}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <time className="text-xs text-[#505b57] md:text-right" dateTime={patent.date.replaceAll('.', '-')}>{patent.date}</time>
                </article>
              ))}
            </div>

            <div className="mt-4 border-l-2 border-gold-500 bg-[#fbf8ec] p-3.5 sm:p-4">
              <div className="text-xs font-bold uppercase text-[#695a1b]">{copy.patents.pendingLabel}</div>
              {copy.patents.pending.map((patent) => (
                <article key={patent.number} className="mt-2 grid gap-1.5 md:grid-cols-[150px_1fr_150px] md:gap-6">
                  <div className="text-sm font-semibold text-[#695a1b]">{patent.number}</div>
                  <div>
                    <h4 className="break-keep text-sm font-semibold leading-6 sm:text-base">{patent.title}</h4>
                    <p className="mt-1 text-xs leading-5 text-[#505b57]">{patent.ownership}</p>
                  </div>
                  <div className="text-xs text-[#505b57] md:text-right">{patent.date}</div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="certifications" className="site-band scroll-mt-24">
        <div className="container-custom">
          <div className="grid gap-3 border-b border-[#c6ceca] pb-5 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#695a1b]">
                <BadgeCheck className="h-4 w-4" />
                {copy.certifications.eyebrow}
              </div>
              <h2 className="mt-2 max-w-lg break-keep text-2xl font-bold leading-tight text-[#151a19] lg:text-3xl">{copy.certifications.title}</h2>
            </div>
            <p className="max-w-2xl break-keep text-sm leading-6 text-[#505b57]">{copy.certifications.intro}</p>
          </div>

          <div className="grid gap-x-5 sm:grid-cols-2 lg:grid-cols-3">
            {copy.certifications.items.map((item) => (
              <article key={item.number} className="border-b border-[#dce1de] py-4">
                <div className="text-xs font-bold uppercase text-[#695a1b]">{item.category}</div>
                <h3 className="mt-1 break-keep text-base font-semibold leading-6 text-[#202725]">{item.title}</h3>
                <div className="mt-1 text-sm font-semibold leading-6 text-[#303735]">{item.number}</div>
                <p className="break-keep text-xs leading-5 text-[#505b57]">{item.detail}</p>
                <div className="mt-1 text-xs leading-5 text-[#505b57]">{item.date}</div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex gap-3 border-l-2 border-[#8c7200] pl-5 text-xs leading-6 text-[#68716f] sm:text-sm">
            <BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-[#8c7200]" />
            <p className="break-keep">{copy.certifications.note}</p>
          </div>
          <div id="procurement-history" className="mt-5 scroll-mt-24 border-t border-[#c6ceca] pt-4">
            <h3 className="text-lg font-semibold text-[#202725]">{copy.procurementHistory.heading}</h3>
            <div className="mt-3 grid gap-3 border-b border-[#d7dcda] pb-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
              <div>
                <p className="break-keep text-sm font-semibold text-[#202725]">{copy.procurementHistory.title}</p>
                <p className="mt-1 break-keep text-xs leading-5 text-[#596361]">{copy.procurementHistory.models}</p>
                <p className="mt-1 text-xs leading-5 text-[#596361]">{copy.procurementHistory.numbers}</p>
              </div>
              <p className="text-xs leading-5 text-[#596361] sm:text-right">{copy.procurementHistory.date} <span className="font-semibold">· {copy.procurementHistory.status}</span></p>
            </div>
          </div>
        </div>
      </section>

      <section id="company-info" aria-labelledby="company-info-title" className="scroll-mt-24 border-b border-[#dce1de] bg-white py-4 sm:py-5 lg:py-6">
        <div className="container-custom grid gap-3 lg:grid-cols-[0.75fr_1.25fr] lg:gap-10">
          <div>
            <div className="page-kicker">Company Info</div>
            <h2 id="company-info-title" className="break-keep text-2xl font-bold tracking-normal text-[#151a19] lg:text-3xl">{isKo ? '회사 기본정보' : 'Company information'}</h2>
            <div className="mt-2.5 flex flex-wrap items-start gap-x-4 gap-y-2">
              <Link href="/news" className="inline-flex items-center gap-2 border-b border-[#151a19] pb-1 text-sm font-semibold text-[#151a19]">
                {copy.links.news}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 border-b border-[#151a19] pb-1 text-sm font-semibold text-[#151a19]">
                {copy.links.contact}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <dl className="min-w-0 border-t border-[#9fa8a5] text-sm">
            {companyInfo.map(([label, value]) => (
              <div key={label} className="grid gap-y-0.5 border-b border-[#d2d7d4] py-2.5 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-x-5">
                <dt className="text-[#7a8380]">{label}</dt>
                <dd className="break-keep font-semibold leading-6 text-[#202725]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  )
}

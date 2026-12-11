import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import HeroSection from '@/components/home/HeroSection'
import TechFeatures from '@/components/home/TechFeatures'
import ApplicationsSection from '@/components/home/ApplicationsSection'
import ProductHighlight from '@/components/home/ProductHighlight'
import CtaBanner from '@/components/home/CtaBanner'
import CompanyIdentitySection from '@/components/home/CompanyIdentitySection'
import JsonLd from '@/components/seo/JsonLd'
import { createPageMetadata } from '@/lib/seo'
import { homePageJsonLd } from '@/lib/structuredData'
import { Link } from '@/i18n/navigation'
import { companyNewsItems, localizeCompanyNews } from '@/lib/companyNews'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return createPageMetadata({
    locale,
    title: locale === 'ko' ? '워터비 - 수질 측정 전문기업' : 'Waterbee - Water Quality Measurement Specialist',
    description:
      locale === 'ko'
        ? '워터비는 회전전극식 잔류염소계, 온라인 탁도계, pH계, 전기전도도계와 스마트 수질 모니터링 시스템을 개발하는 수질계측 전문기업입니다.'
        : 'Waterbee develops rotating-electrode residual chlorine analyzers, online turbidity meters, pH and conductivity meters, and smart water-quality monitoring systems.',
    absoluteTitle: true,
    imageAlt:
      locale === 'ko'
        ? '워터비 수질계측기와 수질 모니터링 솔루션'
        : 'Waterbee water-quality instruments and monitoring solutions',
    keywords:
      locale === 'ko'
        ? ['워터비', '수질계측기', '탁도계', '잔류염소계', 'pH계', '전기전도도계', '수질 모니터링']
        : ['Waterbee', 'water quality instruments', 'turbidity meter', 'residual chlorine analyzer', 'pH meter', 'conductivity meter'],
  })
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const latest = localizeCompanyNews(companyNewsItems[0], locale)

  return (
    <>
      <JsonLd data={homePageJsonLd(locale)} />
      <HeroSection />
      <ProductHighlight locale={locale} />
      <TechFeatures />
      <ApplicationsSection />
      <section aria-label={locale === 'ko' ? '최근 소식' : 'Latest news'} className="site-band">
        <div className="container-custom flex flex-col gap-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
          <div>
            <p className="text-sm font-semibold text-[#426554]">{locale === 'ko' ? '최근 소식' : 'Latest news'} <time className="ml-2 font-normal tabular-nums" dateTime={latest.date}>{latest.date.replaceAll('-', '.')}</time></p>
            <h2 className="mt-1.5 break-keep text-xl font-bold leading-snug sm:text-[26px]"><Link href={'/news#' + latest.id} className="link-label">{latest.title}</Link></h2>
          </div>
          <Link href="/news" className="tech-link link-label shrink-0">{locale === 'ko' ? '소식 전체 보기' : 'All news'}</Link>
        </div>
      </section>
      <CompanyIdentitySection locale={locale} />
      <CtaBanner />
    </>
  )
}

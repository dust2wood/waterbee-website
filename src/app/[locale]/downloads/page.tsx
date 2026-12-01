import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import JsonLd from '@/components/seo/JsonLd'
import Breadcrumb from '@/components/ui/Breadcrumb'
import ProductDocuments from '@/components/products/ProductDocuments'
import { createPageMetadata } from '@/lib/seo'
import { breadcrumbJsonLd } from '@/lib/structuredData'
import DownloadsClient from './DownloadsClient'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return createPageMetadata({
    locale, path: '/downloads',
    title: locale === 'ko' ? '자료실 | 매뉴얼·통신·CAD' : 'Downloads | Manuals, Modbus & CAD',
    description: locale === 'ko' ? '워터비 탁도계·잔류염소계 사용자 설명서, WBSC10 Modbus RTU 통신 안내서, 수질계측기 외형도 및 CAD 자료.' : 'Waterbee turbidity and residual chlorine user manuals, WBSC10 Modbus RTU protocol guide, instrument outline drawings and CAD files.',
  })
}

export default async function DownloadsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const isKo = locale === 'ko'
  return (
    <div className="min-h-screen bg-white pt-16 text-[#202725] lg:pt-20">
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: isKo ? '홈' : 'Home' }, { name: isKo ? '자료실' : 'Downloads', path: '/downloads' }])} />
      <div className="border-b border-[#d7dcda] py-4"><div className="container-custom"><Breadcrumb items={[{ label: isKo ? '홈' : 'Home', href: '/' }, { label: isKo ? '자료실' : 'Downloads' }]} /></div></div>
      <section className="border-b border-[#d7dcda] bg-[#f3f5f3] py-10 lg:py-14">
        <div className="container-custom">
          <p className="text-xs font-bold text-[#8c7200]">WATERBEE / DOWNLOADS</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{isKo ? '자료실' : 'Downloads'}</h1>
          <p className="mt-4 break-keep text-base leading-7 text-[#596361]">{isKo ? '수질계측기 사용자 설명서 · 통신 자료 · 외형도 및 CAD' : 'Water quality instrument manuals, communication guides and CAD drawings'}</p>
        </div>
      </section>
      <ProductDocuments isKo={isKo} />
      <DownloadsClient isKo={isKo} />
    </div>
  )
}

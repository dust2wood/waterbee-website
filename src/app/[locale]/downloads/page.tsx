import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import JsonLd from '@/components/seo/JsonLd'
import Breadcrumb from '@/components/ui/Breadcrumb'
import ProductDocuments from '@/components/products/ProductDocuments'
import CatalogueDownloads from '@/components/products/CatalogueDownloads'
import { createPageMetadata } from '@/lib/seo'
import { breadcrumbJsonLd } from '@/lib/structuredData'
import DownloadsClient from './DownloadsClient'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return createPageMetadata({
    locale, path: '/downloads',
    title: locale === 'ko' ? '자료실 | 카탈로그·매뉴얼·CAD' : 'Downloads | Catalogues, Manuals & CAD',
    description: locale === 'ko' ? '워터비 수질계측기와 스마트 여과드레인 카탈로그, 탁도·잔류염소·pH·전기전도도 매뉴얼, Modbus RTU 안내서와 CAD.' : 'Waterbee instrument and filter-drain catalogues, user manuals for turbidity, residual chlorine, pH and conductivity, Modbus RTU guide and CAD.',
  })
}

export default async function DownloadsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const isKo = locale === 'ko'
  return (
    <div className="min-h-screen bg-white pt-16 text-[#202725] lg:pt-20">
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: isKo ? '홈' : 'Home' }, { name: isKo ? '자료실' : 'Downloads', path: '/downloads' }])} />
      <div className="border-b border-[#dce1de] py-2.5 sm:py-3"><div className="container-custom"><Breadcrumb items={[{ label: isKo ? '홈' : 'Home', href: '/' }, { label: isKo ? '자료실' : 'Downloads' }]} /></div></div>
      <section className="page-intro">
        <div className="container-custom">
          <p className="page-kicker">WATERBEE / DOWNLOADS</p>
          <h1 className="page-title">{isKo ? '자료실' : 'Downloads'}</h1>
          <nav aria-label={isKo ? '자료 유형' : 'Document types'} className="mt-3 flex flex-wrap gap-x-5">
            <a href="#catalogues" className="tech-link">{isKo ? '카탈로그' : 'Catalogues'}</a>
            <a href="#product-documents" className="tech-link">{isKo ? '매뉴얼 · 통신' : 'Manuals & communication'}</a>
            <a href="#outline-drawings" className="tech-link">{isKo ? '외형도 · CAD' : 'Drawings & CAD'}</a>
          </nav>
        </div>
      </section>
      <CatalogueDownloads isKo={isKo} />
      <ProductDocuments isKo={isKo} />
      <DownloadsClient isKo={isKo} />
    </div>
  )
}

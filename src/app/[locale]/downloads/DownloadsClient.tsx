'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Download, Search, X } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { drawingBase, drawingFile, drawingFormats, drawingPreview, productDrawings } from '@/lib/productDrawings'

export default function DownloadsClient({ isKo }: { isKo: boolean }) {
  const [query, setQuery] = useState('')
  const [model, setModel] = useState('all')
  const search = query.trim().toLocaleLowerCase()
  const items = productDrawings.filter((item) => (model === 'all' || item.slug === model)
    && `${item.model} ${item.name} ${item.nameEn}`.toLocaleLowerCase().includes(search))

  return (
    <section id="outline-drawings" aria-labelledby="drawing-downloads-title" className="container-custom scroll-mt-20 py-6 sm:py-8 lg:scroll-mt-24 lg:py-10">
      <h2 id="drawing-downloads-title" className="mb-4 text-2xl font-bold">{isKo ? '외형도 · CAD' : 'Outline drawings & CAD'}</h2>
      <div className="grid gap-3 border-b border-[#dce1de] pb-4 sm:grid-cols-[minmax(0,1fr)_210px]">
        <div>
          <label htmlFor="drawing-search" className="mb-2 block text-sm font-semibold">{isKo ? '모델·제품명' : 'Model or product name'}</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-[#68716f]" />
            <input id="drawing-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={isKo ? '예: WBTU10, 탁도계' : 'e.g. WBTU10, turbidity'} className="h-12 w-full border border-[#aeb6b3] bg-white pl-12 pr-12 text-base outline-offset-2 focus:outline-[#8c7200]" />
            {query && <button type="button" onClick={() => setQuery('')} title={isKo ? '검색어 지우기' : 'Clear search'} className="absolute right-0 top-0 flex h-12 w-12 items-center justify-center"><X className="h-4 w-4" /></button>}
          </div>
        </div>
        <div>
          <label htmlFor="drawing-model" className="mb-2 block text-sm font-semibold">{isKo ? '제품 선택' : 'Product'}</label>
          <select id="drawing-model" value={model} onChange={(event) => setModel(event.target.value)} className="h-12 w-full border border-[#aeb6b3] bg-white px-4 text-base outline-offset-2 focus:outline-[#8c7200]">
            <option value="all">{isKo ? '전체 제품' : 'All products'}</option>
            {productDrawings.map((item) => <option key={item.slug} value={item.slug}>{item.model}</option>)}
          </select>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
        <p role="status" className="text-[#68716f]">{isKo ? '외형도 · CAD' : 'Outline drawings & CAD'} <strong className="ml-2 text-[#202725]">{items.length}</strong></p>
        <a href={`${drawingBase}/Waterbee_Outline_Drawings.pdf`} download className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#202725]"><Download className="h-4 w-4" />{isKo ? '전체 외형도 PDF' : 'All drawings · PDF'}</a>
      </div>
      <div className="hidden grid-cols-[130px_minmax(0,1fr)_260px] gap-7 border-y border-[#c6ceca] bg-[#f8faf8] px-5 py-2.5 text-xs font-semibold text-[#505b57] lg:grid">
        <span>{isKo ? '도면' : 'Drawing'}</span><span>{isKo ? '제품 / 적용 치수' : 'Product / dimensions shown'}</span><span>{isKo ? '다운로드' : 'Download'}</span>
      </div>
      <div className="border-t border-[#aeb6b3] lg:border-t-0">
        {items.map((item) => (
          <article key={item.slug} className="grid grid-cols-[84px_minmax(0,1fr)] items-start gap-3 border-b border-[#dce1de] py-4 sm:grid-cols-[130px_minmax(0,1fr)] sm:gap-x-6 lg:grid-cols-[130px_minmax(0,1fr)_260px] lg:items-center lg:px-5">
            <Link href={`/products/${item.slug}#drawings`} className="relative col-start-1 row-start-1 block aspect-[1.35] w-full border border-[#e3e7e5] bg-white" aria-label={`${item.model} ${isKo ? '외형도 보기' : 'view drawing'}`}>
              <Image src={drawingPreview(item.model, 1)} alt="" fill unoptimized sizes="(max-width: 639px) 84px, 130px" className="object-contain p-1.5" />
            </Link>
            <div className="min-w-0">
              <Link href={`/products/${item.slug}#drawings`} className="inline-flex items-center gap-3 text-xl font-bold text-[#202725] hover:text-[#8c7200]">{item.model}<ArrowUpRight className="h-4 w-4" /></Link>
              <h3 className="mt-1 text-sm font-semibold text-[#596361]">{isKo ? item.name : item.nameEn}</h3>
              <p className="mt-1 break-keep text-sm leading-5 text-[#505b57]">{item.metrics.slice(0, 2).map((metric) => `${isKo ? metric.label : metric.labelEn} ${metric.value}`).join(' · ')}</p>
              {item.slug === 'wbsc10' && <p className="mt-1 text-xs leading-5 text-[#68716f]">{isKo ? '190 × 180 mm 본체형 · 깊이와 등각도는 REF' : '190 × 180 mm enclosure · depth and isometric view are REF'}</p>}
              {item.slug === 'wbph10' && <p className="mt-1 text-xs leading-5 text-[#68716f]">{isKo ? '110 mm 구간은 참고치수(REF)' : '110 mm body segment: reference dimension (REF)'}</p>}
            </div>
            <div className="col-span-2 sm:col-span-1 sm:col-start-2 lg:col-start-auto">
              <div className="flex gap-2">
                {drawingFormats.map((format) => (
                  <a key={format} href={drawingFile(item.model, format)} download aria-label={`${item.model} ${format} ${isKo ? '다운로드' : 'download'}`} className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 border border-[#aeb6b3] px-2 text-sm font-semibold text-[#202725] hover:bg-[#f1f3f1]"><Download className="h-3.5 w-3.5" />{format}</a>
                ))}
              </div>
              <p className="mt-2 text-xs text-[#68716f]">{isKo ? 'PDF A4 가로 · CAD mm / 1:1' : 'PDF A4 landscape · CAD mm / 1:1'}</p>
            </div>
          </article>
        ))}
        {!items.length && <div className="py-16 text-center"><p className="text-[#596361]">{isKo ? '일치하는 공개 도면이 없습니다.' : 'No matching drawings.'}</p><button type="button" onClick={() => { setQuery(''); setModel('all') }} className="mt-4 text-sm font-semibold underline underline-offset-4">{isKo ? '검색 초기화' : 'Reset filters'}</button></div>}
      </div>
      <div className="mt-5 grid gap-4 text-sm leading-6 text-[#505b57] lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-8">
        <p>{isKo ? '도면 기입 치수 기준 · 설치·제작 전 납품 형상과 배관 구성 확인 · REF: 참고치수' : 'Written drawing dimensions · Supplied configuration check before installation or fabrication · REF: reference dimension'}</p>
        <div><p className="font-semibold text-[#202725]">{isKo ? '맞춤 구성 도면' : 'Configuration-specific drawings'}</p><Link href="/contact" className="inline-flex min-h-11 items-center gap-2 text-[#202725]">{isKo ? '도면 문의' : 'Request a drawing'}<ArrowUpRight className="h-4 w-4" /></Link></div>
      </div>
    </section>
  )
}

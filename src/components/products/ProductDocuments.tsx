import { Download } from 'lucide-react'
import { getProductDocuments } from '@/lib/productDocuments'

export default function ProductDocuments({ isKo, slug }: { isKo: boolean; slug?: string }) {
  const { manuals, communication } = getProductDocuments(slug, isKo)
  const groups = [
    { title: isKo ? '사용자 설명서' : 'User manuals', documents: manuals },
    { title: isKo ? '통신 자료' : 'Communication', documents: communication },
  ]

  if (!manuals.length && !communication.length) return null

  return (
    <section id="product-documents" aria-labelledby="product-documents-title" className="scroll-mt-36 border-b border-[#dce1de] py-6 sm:py-8 lg:scroll-mt-40 lg:py-9">
      <div className="container-custom">
        <h2 id="product-documents-title" className="break-keep text-2xl font-bold text-[#202725]">
          {isKo ? '매뉴얼 · 통신 자료' : 'Manuals & communication'}
        </h2>
        <div className="mt-3.5 grid min-w-0 divide-y divide-[#dce1de] border-y border-[#c6ceca] md:mt-4 md:grid-cols-[1.05fr_0.95fr] md:gap-x-6 md:divide-x md:divide-y-0">
          {groups.filter(({ documents }) => documents.length).map(({ title, documents }) => (
            <div key={title} className="min-w-0 py-2.5 sm:py-3 md:[&:not(:first-child)]:pl-6">
              <h3 className="mb-1 text-xs font-semibold text-[#505b57]">{title}</h3>
              <ul>
                {documents.map((document) => (
                  <li key={document.file}>
                    <a href={document.file} download className="grid min-h-12 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-sm px-2 py-1.5 text-[#202725] hover:bg-[#f6f8f6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8c7200]">
                      <span className="min-w-0">
                        <span className="block break-keep text-sm font-semibold leading-6">{isKo ? document.title : document.titleEn}</span>
                        <span className="block text-xs leading-5 text-[#596361]">{document.model} · {document.language === 'ko' ? (isKo ? '국문' : 'Korean') : (isKo ? '영문' : 'English')}</span>
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-bold text-[#596361]"><Download aria-hidden="true" className="h-4 w-4" />PDF</span>
                    </a>
                  </li>
                ))}
              </ul>
              {documents === communication && (
                <p className="mt-2 break-keep px-2 text-xs leading-5 text-[#596361]">
                  {isKo ? '통신 설정과 레지스터는 납품 모델·구성 기준.' : 'Check communication settings and register mapping against the supplied model and configuration.'}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

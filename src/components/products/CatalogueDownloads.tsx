import Image from 'next/image'
import { ArrowUpRight, Download } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { catalogueDocuments } from '@/lib/productDocuments'

export default function CatalogueDownloads({ isKo }: { isKo: boolean }) {
  return (
    <section id="catalogues" aria-labelledby="catalogue-title" className="site-band scroll-mt-20 lg:scroll-mt-24">
      <div className="container-custom">
        <h2 id="catalogue-title" className="text-2xl font-bold">{isKo ? '제품 카탈로그' : 'Product catalogues'}</h2>
        <div className="mt-4 grid border-y border-[#c6ceca] sm:grid-cols-2 sm:divide-x sm:divide-[#dce1de]">
          {catalogueDocuments.map((item, i) => (
            <article key={item.path} className="grid grid-cols-[76px_minmax(0,1fr)] items-center gap-3 border-b border-[#dce1de] py-3 last:border-b-0 sm:grid-cols-[92px_minmax(0,1fr)] sm:gap-4 sm:border-b-0 sm:py-4 sm:[&:not(:first-child)]:pl-4 sm:[&:not(:last-child)]:pr-4 lg:grid-cols-[114px_minmax(0,1fr)]">
              <div className="relative aspect-square overflow-hidden">
                <Image src={item.image} fill alt="" sizes="114px" className={i ? 'object-cover' : 'object-contain p-2'} />
              </div>
              <div className="min-w-0">
                <Link className="inline-flex items-start gap-1.5 text-base font-semibold hover:text-[#695a1b]" href={item.product}>
                  <span className="break-keep">{isKo ? item.title : item.titleEn}</span>
                  <ArrowUpRight aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                </Link>
                <p className="mt-1 break-keep text-sm leading-5 text-[#505b57]">{isKo ? item.description : item.descriptionEn}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(['ko', 'en'] as const).map(language => (
                    <a key={language} href={`${item.path}-${language}.pdf`} download aria-label={`${isKo ? item.title : item.titleEn}, ${language === 'ko' ? (isKo ? '국문' : 'Korean') : (isKo ? '영문' : 'English')} PDF`} className="inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-[#b7c1bb] px-2.5 text-xs font-semibold hover:bg-[#f6f8f6]">
                      <Download aria-hidden="true" className="h-3.5 w-3.5" />
                      {language === 'ko' ? (isKo ? '국문 PDF' : 'Korean PDF') : (isKo ? '영문 PDF' : 'English PDF')}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

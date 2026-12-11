import Image from 'next/image'
import { Download } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { catalogueDocuments } from '@/lib/productDocuments'

export default function CatalogueDownloads({ isKo }: { isKo: boolean }) {
  return (
    <section id="catalogues" aria-labelledby="catalogue-title" className="site-band scroll-mt-20 lg:scroll-mt-24">
      <div className="container-custom">
        <h2 id="catalogue-title" className="text-2xl font-bold">{isKo ? '제품 카탈로그' : 'Product catalogues'}</h2>
        <div className="mt-4 grid divide-y divide-[#dce1de] sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
          {catalogueDocuments.map((item, i) => (
            <article key={item.path} className="grid grid-cols-[76px_minmax(0,1fr)] items-center gap-3 py-3 sm:grid-cols-[92px_minmax(0,1fr)] sm:gap-4 sm:py-4 lg:grid-cols-[114px_minmax(0,1fr)]">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-[#f2f5f3]">
                <Image src={item.image} fill alt="" sizes="114px" className={i ? 'object-cover' : 'object-contain p-2'} />
              </div>
              <div className="min-w-0">
                <Link className="link-label break-keep text-base font-semibold hover:text-[#695a1b]" href={item.product}>
                  {isKo ? item.title : item.titleEn}
                </Link>
                <p className="mt-1 break-keep text-sm leading-5 text-[#505b57]">{isKo ? item.description : item.descriptionEn}</p>
                <div className="mt-1 flex flex-wrap gap-x-4">
                  {(['ko', 'en'] as const).map(language => (
                    <a key={language} href={`${item.path}-${language}.pdf`} download aria-label={`${isKo ? item.title : item.titleEn}, ${language === 'ko' ? (isKo ? '국문' : 'Korean') : (isKo ? '영문' : 'English')} PDF`} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#345447] hover:underline hover:underline-offset-4">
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

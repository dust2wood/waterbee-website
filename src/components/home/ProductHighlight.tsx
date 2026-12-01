import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { getFeaturedProducts } from '@/lib/products'

const imageSizing: Record<string, string> = {
  wbsc10: 'h-[70%] w-[78%]',
  wbtu10: 'h-[87%] w-[85%]',
  wbfc10: 'h-[87%] w-[85%]',
  wbph10: 'h-[61%] w-[54%]',
  wbec10: 'h-[55%] w-[48%]',
}

export default async function ProductHighlight({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'product_highlight' })
  const isKo = locale === 'ko'
  const products = getFeaturedProducts()

  return (
    <section id="featured-products" className="site-band scroll-mt-16 lg:scroll-mt-20">
      <div className="container-custom">
        <div className="mb-4 flex flex-col gap-2.5 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="page-kicker">{t('badge')}</div>
            <h2 className="page-title">{t('title')}</h2>
            <p className="mt-2 break-keep text-sm leading-6 text-[#505b57] sm:text-base">{t('subtitle')}</p>
          </div>
          <Link
            href="/products"
            className="tech-link w-fit shrink-0"
          >
            {t('view_all')}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid border-t border-[#c6ceca] sm:grid-cols-3 lg:grid-cols-5">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group grid min-w-0 grid-cols-[76px_minmax(0,1fr)_16px] items-center gap-3 border-b border-[#dce1de] px-1 py-1.5 transition-colors hover:bg-[#f6f8f6] sm:flex sm:flex-col sm:items-stretch sm:gap-0 sm:border-r sm:px-3 sm:py-2.5 sm:last:border-r-0 lg:px-4"
            >
              <div className="relative flex h-[94px] shrink-0 items-center justify-center sm:h-[137px] lg:h-[157px]">
                <div className={`relative ${imageSizing[product.slug] ?? 'h-[78%] w-[78%]'}`}>
                  <Image
                    src={product.image}
                    alt=""
                    fill
                    className="object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.025]"
                    sizes="(max-width: 639px) 76px, (max-width: 1023px) 28vw, 18vw"
                  />
                </div>
              </div>

              <div className="flex min-w-0 flex-1 flex-col sm:px-1 sm:pb-2">
                <div className="text-xs font-bold uppercase text-[#695a1b]">{product.model}</div>
                <h3 className="mt-0.5 break-keep text-base font-semibold leading-5 text-[#171c1b] sm:mt-1 sm:min-h-10">
                  {isKo ? product.name : product.nameEn}
                </h3>
                <div className="mt-auto flex items-end justify-between gap-1 pt-1 sm:pt-2">
                  <div>
                    <div className="hidden text-xs text-[#596361] sm:block">
                      {isKo ? product.specs[0].label : product.specs[0].labelEn}
                    </div>
                    <div className="break-keep text-xs leading-5 text-[#505b57] sm:mt-0.5">
                      {isKo ? product.specs[0].value : product.specs[0].valueEn}
                    </div>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="hidden h-4 w-4 shrink-0 text-[#596361] transition-colors group-hover:text-[#151a19] sm:block" />
                </div>
              </div>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#596361] sm:hidden" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

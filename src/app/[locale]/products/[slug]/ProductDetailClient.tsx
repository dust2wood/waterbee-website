'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowLeft, Check, Download, Mail, Phone } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { Product } from '@/lib/products'
import ProductSpecTable from '@/components/products/ProductSpecTable'
import Breadcrumb from '@/components/ui/Breadcrumb'
import ProductDrawings from '@/components/products/ProductDrawings'
import ProductDocuments from '@/components/products/ProductDocuments'
import { getProductDrawing } from '@/lib/productDrawings'
import { getProductDocuments } from '@/lib/productDocuments'

const imageSizing: Record<string, string> = {
  wbsc10: 'h-[330px] w-[76%] sm:h-[440px]',
  wbtu10: 'h-[370px] w-[82%] sm:h-[490px]',
  wbfc10: 'h-[370px] w-[82%] sm:h-[490px]',
  wbph10: 'h-[330px] w-[42%] sm:h-[430px]',
  wbec10: 'h-[300px] w-[34%] sm:h-[400px]',
  'wbph-pbs01': 'h-[360px] w-[56%] sm:h-[475px]',
  'wbec-cond': 'h-[360px] w-[56%] sm:h-[475px]',
  'ph-ec-board': 'h-[310px] w-[92%] sm:h-[410px]',
  'sampling-tank': 'h-[360px] w-[82%] sm:h-[470px]',
  'wbtu10-lamp-kit': 'h-[270px] w-[68%] sm:h-[360px]',
  'wbfc10-electrode-kit': 'h-[300px] w-[80%] sm:h-[400px]',
  'wbfc10-ceramic-beads': 'h-[310px] w-[74%] sm:h-[410px]',
}

const seamlessRenderSlugs = new Set([
  'wbtu10-lamp-kit',
  'wbfc10-electrode-kit',
  'wbfc10-ceramic-beads',
])

export default function ProductDetailClient({ product }: { product: Product }) {
  const locale = useLocale()
  const isKo = locale === 'ko'
  const t = useTranslations('products')
  const tNav = useTranslations('nav')
  const [activeImage, setActiveImage] = useState(product.image)
  const isPhoto = product.slug === 'filter-drain'
  const isSeamlessRender = seamlessRenderSlugs.has(product.slug)
  const title = isKo ? product.name : product.nameEn
  const description = isKo ? product.description : product.descriptionEn
  const features = isKo ? product.features : product.featuresEn
  const drawing = getProductDrawing(product.slug)
  const { manuals, communication } = getProductDocuments(product.slug, isKo)
  const hasDocuments = manuals.length > 0 || communication.length > 0

  return (
    <div className="min-h-screen bg-white pt-16 lg:pt-20">
      <div className="border-b border-[#dce1de] py-2.5 sm:py-3">
        <div className="container-custom">
          <Breadcrumb
            items={[
              { label: tNav('home'), href: '/' },
              { label: tNav('products'), href: '/products' },
              { label: title },
            ]}
          />
        </div>
      </div>

      <section className="site-band">
        <div className="container-custom grid gap-y-4 lg:grid-cols-[1fr_0.95fr] lg:gap-x-12 lg:gap-y-5">
          <div className="min-w-0 lg:col-start-2 lg:row-start-1">
            <div className="page-kicker mb-0 flex-wrap gap-y-1">
              {product.model}
              <span className="font-medium normal-case text-[#596361]">{isKo ? product.category : product.categoryEn}</span>
            </div>
            <h1 className="mt-2 break-keep text-[28px] font-bold leading-tight text-[#151a19] sm:text-4xl lg:text-[42px]">{title}</h1>
            <p className="mt-2.5 break-keep text-sm leading-6 text-[#505b57] sm:text-base sm:leading-7">{isKo ? product.shortDescription : product.shortDescriptionEn}</p>
          </div>
          <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <div className="relative flex h-[242px] items-center justify-center overflow-hidden rounded-sm sm:h-[345px] lg:h-[405px]">
              {isPhoto ? (
                <Image src={activeImage} alt={title} fill priority className="object-contain" sizes="(max-width: 1023px) 95vw, 50vw" />
              ) : (
                <div className={`relative max-h-[90%] ${imageSizing[product.slug] ?? 'h-[340px] w-[76%] sm:h-[450px]'}`}>
                  <Image
                    src={activeImage}
                    alt={title}
                    fill
                    priority
                    unoptimized={activeImage.endsWith('.svg')}
                    className={`object-contain ${isSeamlessRender ? '' : 'mix-blend-multiply'}`}
                    sizes="(max-width: 1023px) 80vw, 43vw"
                  />
                  {isSeamlessRender && (
                    <span className="pointer-events-none absolute inset-0 shadow-[inset_0_0_22px_16px_white] lg:shadow-[inset_0_0_38px_26px_white]" />
                  )}
                </div>
              )}
            </div>

            {product.gallery.length > 1 && (
              <div className="mt-2 flex flex-wrap justify-center gap-2">
                {product.gallery.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActiveImage(image)}
                    aria-label={`${product.model} ${isKo ? '제품 사진' : 'product view'} ${index + 1}`}
                    aria-pressed={activeImage === image}
                    className={`relative h-14 w-16 overflow-hidden rounded-sm border bg-white sm:h-16 sm:w-[76px] ${activeImage === image ? 'border-[#827027] ring-1 ring-[#827027]' : 'border-[#dce1de] hover:border-[#6c8077]'}`}
                  >
                    <Image
                      src={image}
                      alt=""
                      fill
                      unoptimized={image.endsWith('.svg')}
                      className={isPhoto ? 'object-cover' : 'object-contain p-2 mix-blend-multiply'}
                      sizes="76px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="min-w-0 lg:col-start-2 lg:row-start-2">
            <div className="w-full">
              <dl className="border-t border-[#c6ceca]">
                {product.specs.slice(0, 4).map((spec) => (
                  <div key={spec.label} className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] gap-3 border-b border-[#dce1de] py-2.5 text-sm leading-5 sm:py-3">
                    <dt className="break-keep text-[#505b57]">{isKo ? spec.label : spec.labelEn}</dt>
                    <dd className="break-keep font-semibold text-[#202725]">{isKo ? spec.value : spec.valueEn}</dd>
                  </div>
                ))}
              </dl>

              {product.group === 'instrumentation' && (
                <div className="mt-4 border-l-2 border-[#c9a72d] pl-3 text-sm leading-6 text-[#505b57]">
                  <p className="font-semibold text-[#202725]">{isKo ? '공급 구성' : 'System configuration'}</p>
                  <p className="mt-1">{product.slug === 'wbsc10'
                    ? (isKo ? '1채널 또는 2채널 구성. 연결 센서·출력 배정은 납품 사양 기준.' : 'One- or two-channel configurations. Sensor connections and output assignments follow the supplied specification.')
                    : (isKo ? `${product.model} 센서 + WBSC10 컨트롤러. 신호 출력과 통신은 컨트롤러 구성 기준.` : `${product.model} sensor + WBSC10 controller. Outputs and communication depend on the controller configuration.`)}</p>
                </div>
              )}

              {product.purchasable && (
                <div className="mt-5 border-l-2 border-gold-500 pl-4">
                  <div className="text-xs text-[#7a8380]">{isKo ? product.compatibility : product.compatibilityEn}</div>
                  <div className="mt-1 text-base font-semibold text-[#202725]">{isKo ? product.price : product.priceEn}</div>
                </div>
              )}

              {drawing && <a href="#drawings" className="tech-link mt-1.5"><Download className="h-4 w-4" />{isKo ? '외형도 · CAD 다운로드' : 'Outline drawing & CAD'}</a>}

              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:support@waterbee.co.kr?subject=${encodeURIComponent(`[WATERBEE] ${product.model} ${isKo ? '제품 문의' : 'Product Inquiry'}`)}`}
                  className="btn-primary flex-1"
                >
                  <Mail className="h-4 w-4" />
                  {t('inquiry')}
                </a>
                <a href="tel:1555-3534" className="btn-secondary shrink-0">
                  <Phone className="h-4 w-4" />
                  1555-3534
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav aria-label={isKo ? '제품 상세 항목' : 'Product sections'} className="sticky top-16 z-20 border-b border-[#d7dcda] bg-[#f8faf8] lg:top-20">
        <div className="container-custom flex justify-between gap-2 whitespace-nowrap text-xs font-semibold sm:justify-start sm:gap-8 sm:text-sm">
          <a href="#overview" className="py-4 text-[#596361] hover:text-[#8c7200]">{t('overview')}</a>
          <a href="#specifications" className="py-4 text-[#596361] hover:text-[#8c7200]">{isKo ? '주요 사양' : <><span className="sm:hidden">Specs</span><span className="hidden sm:inline">Specifications</span></>}</a>
          {drawing && <a href="#drawings" className="py-4 text-[#596361] hover:text-[#8c7200]">{isKo ? '외형 치수' : 'Dimensions'}</a>}
          {(drawing || hasDocuments) && <a href={hasDocuments ? '#product-documents' : '#downloads'} className="py-4 text-[#596361] hover:text-[#8c7200]">{isKo ? '다운로드' : <><span className="sm:hidden">Files</span><span className="hidden sm:inline">Downloads</span></>}</a>}
        </div>
      </nav>

      <section id="overview" className="site-band scroll-mt-36 lg:scroll-mt-40">
        <div className="container-custom grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          <div>
            <div className="text-xs font-bold uppercase text-[#8c7200]">{t('overview')}</div>
            <h2 className="mt-4 break-keep text-3xl font-bold tracking-normal text-[#151a19]">{title}</h2>
          </div>
          <div>
            <ul className="space-y-2 text-base leading-7 text-[#596361]">{description.split('\n').map(point => <li key={point} className="flex gap-3"><span aria-hidden="true" className="mt-3 h-1 w-1 shrink-0 bg-[#8c7200]" /><span>{point}</span></li>)}</ul>
            <div className="mt-6 grid gap-x-8 gap-y-0 border-t border-[#aeb6b3] sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature} className="flex gap-3 border-b border-[#d7dcda] py-4 text-sm leading-6 text-[#303735]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#8c7200]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {isPhoto && (
        <section aria-label={isKo ? '여과드레인 시스템 사진' : 'Filter-drain system photos'} className="border-t border-[#d7dcda] py-8 lg:py-12">
          <div className="container-custom">
            <div className="grid gap-6 md:grid-cols-2">
              {[
                { image: 'filter-drain-cheonan-20260917.webp', alt: isKo ? '여과드레인 시스템 배관 구성' : 'Filter-drain system piping configuration' },
                { image: 'filter-drain-woojin-20260917.webp', alt: isKo ? '여과드레인 시스템 시험 설비' : 'Filter-drain system test setup' },
              ].map((site) => (
                <div key={site.image} className="relative aspect-[4/3] overflow-hidden bg-[#f1f3f1]">
                  <Image src={`/images/installations/${site.image}`} alt={site.alt} fill className="object-contain" sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="specifications" className="site-band scroll-mt-36 lg:scroll-mt-40">
        <div className="container-custom">
          <ProductSpecTable specs={product.specs} />
          {product.slug === 'wbfc10' && (
            <p className="mt-4 max-w-4xl break-keep text-xs leading-5 text-[#596361]">
              {isKo ? '시험값 출처: 한국환경공단 형식승인용 성능시험성적서 제2024W-16-1호 (2024.03.14).' : 'Test results: Korea Environment Corporation type-approval performance test report No. 2024W-16-1 (14 March 2024).'}
            </p>
          )}
        </div>
      </section>

      {hasDocuments && <ProductDocuments isKo={isKo} slug={product.slug} />}
      {drawing && <ProductDrawings drawing={drawing} isKo={isKo} />}
      {product.slug === 'wbph10' && !drawing && (
        <section id="drawings" className="scroll-mt-36 border-b border-[#d7dcda] py-12 lg:scroll-mt-40">
          <div className="container-custom flex flex-wrap items-center justify-between gap-6">
            <div><h2 className="text-2xl font-bold">{isKo ? '외형도 문의' : 'Outline drawing request'}</h2><p className="mt-3 text-sm leading-6 text-[#68716f]">{isKo ? '납품 센서 사양별 외형도 안내' : 'Drawings matched to the supplied sensor configuration'}</p></div>
            <Link href="/contact" className="btn-secondary"><Mail className="h-4 w-4" />{isKo ? '도면 문의' : 'Request a drawing'}</Link>
          </div>
        </section>
      )}

      <div className="container-custom py-10">
        <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-[#596361] hover:text-[#151a19]">
          <ArrowLeft className="h-4 w-4" />
          {isKo ? '전체 제품으로 돌아가기' : 'Back to all products'}
        </Link>
      </div>
    </div>
  )
}

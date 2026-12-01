'use client'

import Image from 'next/image'
import { useLocale } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'
import { clsx } from 'clsx'
import { Link } from '@/i18n/navigation'
import type { Product } from '@/lib/products'

const imageSizing: Record<string, string> = {
  wbsc10: 'h-[72%] w-[72%]',
  wbtu10: 'h-[84%] w-[82%]',
  wbfc10: 'h-[84%] w-[82%]',
  wbph10: 'h-[62%] w-[42%]',
  wbec10: 'h-[54%] w-[35%]',
  'wbph-pbs01': 'h-[82%] w-[56%]',
  'wbec-cond': 'h-[82%] w-[56%]',
  'ph-ec-board': 'h-[78%] w-[92%]',
  'sampling-tank': 'h-[82%] w-[78%]',
  'wbtu10-lamp-kit': 'h-[66%] w-[66%]',
  'wbfc10-electrode-kit': 'h-[74%] w-[78%]',
  'wbfc10-ceramic-beads': 'h-[76%] w-[72%]',
}

const seamlessRenderSlugs = new Set([
  'wbtu10-lamp-kit',
  'wbfc10-electrode-kit',
  'wbfc10-ceramic-beads',
])

export default function ProductCard({ product, className }: { product: Product; className?: string }) {
  const locale = useLocale()
  const isKo = locale === 'ko'
  const isPhoto = product.slug === 'filter-drain'
  const isSeamlessRender = seamlessRenderSlugs.has(product.slug)

  return (
    <Link
      href={`/products/${product.slug}`}
      className={clsx('group grid min-w-0 grid-cols-[84px_minmax(0,1fr)] items-center gap-3 border-b border-[#dce1de] bg-white px-1 py-3 transition-colors hover:bg-[#f6f8f6] sm:flex sm:flex-col sm:items-stretch sm:gap-0 sm:border-r sm:p-0', className)}
    >
      <div className="relative flex h-[104px] shrink-0 items-center justify-center overflow-hidden sm:mx-4 sm:mt-3 sm:h-[165px] lg:h-[184px]">
        {isPhoto ? (
          <Image
            src={product.image}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 639px) 84px, 48vw"
          />
        ) : (
          <div className={`relative ${imageSizing[product.slug] ?? 'h-[75%] w-[72%]'}`}>
            <Image
              src={product.image}
              alt=""
              fill
              unoptimized={product.image.endsWith('.svg')}
              className={`object-contain transition-transform duration-500 group-hover:scale-[1.025] ${isSeamlessRender ? '' : 'mix-blend-multiply'}`}
              sizes="(max-width: 639px) 84px, (max-width: 1023px) 45vw, 30vw"
            />
            {isSeamlessRender && (
              <span className="pointer-events-none absolute inset-0 shadow-[inset_0_0_12px_8px_white] sm:shadow-[inset_0_0_22px_16px_white]" />
            )}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col sm:p-4 lg:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <span className="text-xs font-bold uppercase text-[#695a1b]">{product.model}</span>
          <span className="hidden text-xs text-[#596361] sm:inline">{isKo ? product.category : product.categoryEn}</span>
        </div>
        <h3 className="mt-1 break-keep text-base font-semibold leading-5 text-[#171c1b] sm:text-lg sm:leading-6">
          {isKo ? product.name : product.nameEn}
        </h3>
        <p className="mb-2 mt-1 break-keep text-sm leading-5 text-[#505b57] sm:mb-3 sm:leading-6">
          {isKo ? product.shortDescription : product.shortDescriptionEn}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 border-t border-[#e0e4e2] pt-2.5">
          <div className="grid gap-0.5 text-xs">
            <span className="hidden text-[#596361] sm:inline">{isKo ? product.specs[0].label : product.specs[0].labelEn}</span>
            <span className="break-keep font-medium text-[#303735]">{isKo ? product.specs[0].value : product.specs[0].valueEn}</span>
          </div>
          <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[#596361] transition-colors group-hover:text-[#171c1b]" />
        </div>
      </div>
    </Link>
  )
}

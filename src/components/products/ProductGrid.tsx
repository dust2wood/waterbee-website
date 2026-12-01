'use client'

import { useState } from 'react'
import { useLocale } from 'next-intl'
import type { Product, ProductGroup } from '@/lib/products'
import ProductCard from './ProductCard'

type GroupFilter = 'all' | ProductGroup

const groupCopy = {
  instrumentation: {
    ko: '수질계측기',
    en: 'Water Quality Instruments',
    descriptionKo: '컨트롤러, 탁도, 잔류염소, pH 및 전기전도도',
    descriptionEn: 'Controller, turbidity, residual chlorine, pH and conductivity',
  },
  smartfarm: {
    ko: '스마트팜 pH·EC',
    en: 'Smart Farm pH & EC',
    descriptionKo: '양액과 관수 수질 관리를 위한 pH·EC 센서와 RS-485 컨버터',
    descriptionEn: 'pH and conductivity sensors with RS-485 converters for nutrient solution and irrigation water',
  },
  system: {
    ko: '여과드레인 시스템',
    en: 'Filter-Drain System',
    descriptionKo: '정밀여과와 수질계측, 자동 배수 제어를 결합한 시스템 제품',
    descriptionEn: 'System products combining filtration, monitoring and automatic drain control',
  },
  accessory: {
    ko: '샘플링 및 유지보수 부품',
    en: 'Sampling & Maintenance Parts',
    descriptionKo: '샘플 공급 장치와 전용 교체 부품',
    descriptionEn: 'Sample supply equipment and dedicated replacement parts',
  },
} as const

const groupOrder: ProductGroup[] = ['instrumentation', 'smartfarm', 'system', 'accessory']

export default function ProductGrid({ products }: { products: Product[] }) {
  const locale = useLocale()
  const isKo = locale === 'ko'
  const [selectedGroup, setSelectedGroup] = useState<GroupFilter>('all')

  const visibleGroups = selectedGroup === 'all' ? groupOrder : [selectedGroup]

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2 border-b border-[#dce1de] pb-4 lg:mb-7" role="group" aria-label={isKo ? '제품군 필터' : 'Product group filter'}>
        {(['all', ...groupOrder] as GroupFilter[]).map((group) => {
          const label = group === 'all' ? (isKo ? '전체 제품' : 'All Products') : (isKo ? groupCopy[group].ko : groupCopy[group].en)
          const active = selectedGroup === group
          return (
            <button
              key={group}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedGroup(group)}
              className={`min-h-11 rounded-sm border px-2.5 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${active ? 'border-[#263a32] bg-[#263a32] text-white' : 'border-[#dce1de] text-[#505b57] hover:border-[#6c8077] hover:bg-[#f6f8f6]'}`}
            >
              {label}
            </button>
          )
        })}
      </div>

      <div className="space-y-7 lg:space-y-9">
        {visibleGroups.map((group) => {
          const groupProducts = products.filter((product) => product.group === group)
          if (groupProducts.length === 0) return null
          const copy = groupCopy[group]

          return (
            <section key={group} id={group} className="scroll-mt-20 lg:scroll-mt-24">
              <div className="mb-3 flex items-baseline justify-between gap-3 sm:mb-4">
                <div>
                  <h2 className="break-keep text-xl font-bold text-[#151a19] sm:text-2xl">
                    {isKo ? copy.ko : copy.en}
                  </h2>
                  <p className="mt-1 break-keep text-sm leading-6 text-[#505b57]">
                    {isKo ? copy.descriptionKo : copy.descriptionEn}
                  </p>
                </div>
                <div className="text-xs font-semibold tabular-nums text-[#596361]">{String(groupProducts.length).padStart(2, '0')}</div>
              </div>

              <div className={`grid border-t border-[#c6ceca] sm:grid-cols-2 sm:border-l ${group === 'instrumentation' || group === 'smartfarm' || group === 'accessory' ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
                {groupProducts.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'

export default async function HeroSection() {
  const t = await getTranslations('hero')

  return (
    <section className="relative overflow-hidden bg-[#102019] pt-16 lg:pt-20">
      <div className="relative flex min-h-[310px] items-center sm:min-h-[360px] lg:min-h-[430px] xl:min-h-[470px]">
        <Image
          src="/images/home/water-landscape.jpg"
          alt=""
          fill
          priority
          className="object-cover object-[center_66%] sm:object-[center_60%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#10211c]/45 sm:bg-transparent sm:bg-gradient-to-r sm:from-[#10211c]/80 sm:via-[#10211c]/50 sm:to-transparent" />

        <div className="container-custom relative py-10 sm:py-14">
          <div className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase text-white/95 sm:mb-4">
            <span className="h-0.5 w-8 bg-gold-500" />
            {t('badge')}
          </div>

          <h1
            className="max-w-4xl break-keep text-[30px] font-bold leading-[1.16] text-white sm:text-[40px] lg:text-[52px]"
          >
            {t('title')}
          </h1>

          <p
            className="mt-3.5 max-w-2xl break-keep text-sm leading-6 text-white/95 sm:mt-4 sm:text-base sm:leading-7"
          >
            {t.rich('subtitle', { unit: (text) => <span className="whitespace-nowrap">{text}</span> })}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-2.5">
            <a
              href="#featured-products"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-sm bg-[#f5c400] px-2.5 py-2 text-[13px] font-bold text-[#151a19] transition-colors hover:bg-[#ffda3c] focus-visible:outline-white sm:gap-2 sm:px-5 sm:text-sm"
            >
              {t('cta_primary')}
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-white/70 bg-black/15 px-2.5 py-2 text-[13px] font-semibold text-white transition-colors hover:border-white hover:bg-black/30 focus-visible:outline-white sm:px-5 sm:text-sm"
            >
              {t('cta_secondary')}
              <ArrowRight className="hidden h-4 w-4 shrink-0 sm:block" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

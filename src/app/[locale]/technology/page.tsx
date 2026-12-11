import type { Metadata } from 'next'
import Image from 'next/image'
import { setRequestLocale } from 'next-intl/server'
import { Bluetooth, BrainCircuit, Download, ShieldCheck, Wifi } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import JsonLd from '@/components/seo/JsonLd'
import TechnicalFigure from '@/components/ui/TechnicalFigure'
import { createPageMetadata } from '@/lib/seo'
import { breadcrumbJsonLd, technologyPageJsonLd } from '@/lib/structuredData'
import { getTechnologyContent } from '@/lib/technologyContent'
import { products } from '@/lib/products'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return createPageMetadata({ locale, path: '/technology',
    title: locale === 'ko' ? '수질계측 핵심 기술' : 'Water-Quality Measurement Technology',
    description: locale === 'ko' ? '회전전극식 잔류염소, 기포 저감형 탁도, 현장 컨트롤러와 센서별 유지관리. Wi-Fi·Bluetooth 및 AI 진단 개발.' : 'Rotating-electrode chlorine, bubble-reduced turbidity, field control and sensor maintenance. Wireless connectivity and AI diagnostic development.',
  })
}

const sectionIds = ['measurement', 'controller', 'connectivity', 'maintenance']
const featureIcons = [Bluetooth, Wifi, BrainCircuit, ShieldCheck]
const partSlugs = ['wbtu10-lamp-kit', 'wbfc10-electrode-kit', 'wbfc10-ceramic-beads']

export default async function TechnologyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const isKo = locale === 'ko'
  const copy = getTechnologyContent(locale)
  const parts = products.filter(p => partSlugs.includes(p.slug))

  return (
    <div className="technology-page bg-white pt-16 lg:pt-20">
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: isKo ? '홈' : 'Home' }, { name: isKo ? '기술' : 'Technology', path: '/technology' }])} />
      <JsonLd data={technologyPageJsonLd(locale)} />
      <header className="page-intro !pb-0">
        <div className="container-custom">
          <p className="page-kicker">Technology</p>
          <h1 className="page-title">{copy.title}</h1>
          <p className="tech-intro">{copy.intro}</p>
          <nav aria-label={isKo ? '기술 바로가기' : 'Technology sections'} className="mt-4 grid grid-cols-2 gap-x-2 border-t border-[#dce1de] sm:mt-5 sm:flex sm:flex-wrap sm:gap-x-7">
            {copy.nav.map((label, i) => (
              <a key={label} href={`#${sectionIds[i]}`} className="flex min-h-11 min-w-0 items-center gap-1.5 border-b border-[#edf0ed] py-1.5 text-sm font-semibold leading-5 hover:text-[#695a1b] sm:gap-2 sm:border-b-0">
                <span aria-hidden="true" className="shrink-0 text-xs text-[#695a1b]">0{i + 1}</span>
                <span className="link-label break-keep">{label}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>
      <section id="measurement" className="tech-section">
        <div className="container-custom">
          <p className="tech-kicker">01 / Measurement</p>
          <h2 className="tech-heading">{copy.measurementTitle}</h2>
          <div className="mt-5 divide-y divide-[#dce1de]">
            {copy.measurements.map(item => (
              <article key={item.model} className="grid gap-y-3 py-5 first:pt-0 lg:grid-cols-[0.9fr_1.1fr] lg:gap-x-10 lg:gap-y-4 lg:py-6">
                <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:self-end">
                  <p className="tech-kicker">{item.model}</p>
                  <h3 className="mt-1 break-keep text-xl font-bold leading-snug lg:text-2xl">{item.title}</h3>
                </div>
                <TechnicalFigure src={item.image} alt={item.alt} isKo={isKo} aspectRatio={item.slug === 'wbfc10' ? '1122 / 1402' : '4 / 3'} />
                <div className="min-w-0 lg:col-start-2 lg:row-start-2">
                  <ul className="space-y-1.5 text-sm leading-6 text-[#505b57]">{item.points.map(point => <li className="flex gap-2" key={point}><span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 bg-[#8c7200]" /><span>{point}</span></li>)}</ul>
                  <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-[#dce1de] py-2.5 sm:gap-4 sm:py-3">
                    {item.metrics.map(([value, label]) => <div key={label} className="min-w-0"><dt className="break-keep text-xs text-[#505b57]">{label}</dt><dd className="mt-1 break-keep text-sm font-bold sm:text-base">{value}</dd></div>)}
                  </dl>
                  <p className="mt-3 break-keep text-sm leading-6 text-[#505b57]"><span className="mr-2 font-semibold text-[#202725]">{copy.care}</span>{item.careText}</p>
                  <Link href={`/products/${item.slug}`} className="tech-link link-label mt-2">{copy.detail}</Link>
                  <div className="mt-2 border-t border-[#dce1de] pt-2">
                    <p className="text-xs font-semibold text-[#596361]">{isKo ? '교체 부품' : 'Replacement parts'}</p>
                    <ul className="flex flex-wrap gap-x-4">
                      {parts.filter(part => part.slug.startsWith(`${item.slug}-`)).map(part => <li key={part.slug}><Link href={`/products/${part.slug}`} className="inline-flex min-h-11 items-center break-keep text-sm font-semibold text-[#345447] underline underline-offset-4">{isKo ? part.name : part.nameEn}</Link></li>)}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="grid border-t border-[#bfc7c4] sm:grid-cols-2 sm:gap-8">
            {copy.sensors.map(sensor => (
              <Link key={sensor.model} href={`/products/${sensor.slug}`} className="group block border-b border-[#d7dcda] py-5">
                <h3 className="font-semibold"><span className="link-label">{sensor.model} <span className="ml-2 text-[#596361]">{sensor.title}</span></span></h3>
                <p className="mt-2 text-sm leading-6 text-[#68716f]">{sensor.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section id="controller" className="tech-section">
        <div className="container-custom">
          <p className="tech-kicker">02 / Controller</p>
          <h2 className="tech-heading">{copy.controller.title}</h2>
          <p className="tech-intro">{copy.controller.intro}</p>
          <div className="mt-4 grid items-center gap-4 lg:grid-cols-[0.65fr_1.35fr] lg:gap-10">
            <div className="relative h-[168px] sm:h-[205px] lg:h-[230px]"><Image src="/images/products/wbsc10-front.png" alt="WBSC10" fill className="object-contain" sizes="(max-width: 1023px) 250px, 340px" /></div>
            <div className="min-w-0">
              <dl className="grid grid-cols-2 border-t border-[#bfc7c4] sm:grid-cols-4">{copy.controller.specs.map(([value, label]) => <div key={label} className="border-b border-[#bfc7c4] px-2 py-4 text-center"><dt className="text-xs text-[#68716f]">{label}</dt><dd className="mt-2 text-lg font-bold">{value}</dd></div>)}</dl>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-[#596361]">{copy.controller.points.map(point => <li key={point}>{point}</li>)}</ul>
              <Link href="/products/wbsc10" className="tech-link link-label mt-3">{copy.detail}</Link>
            </div>
          </div>
        </div>
      </section>
      <section id="connectivity" className="tech-section">
        <div className="container-custom">
          <div className="flex flex-wrap items-center gap-3"><p className="tech-kicker">03 / Connectivity & Diagnostics</p><span className="border-l-2 border-[#d3ac00] pl-3 text-xs font-semibold text-[#68716f]">{copy.connected.badge}</span></div>
          <h2 className="tech-heading">{copy.connected.title}</h2>
          <p className="tech-intro">{copy.connected.intro}</p>
          <div className="mt-4 grid items-center gap-4 lg:grid-cols-2 lg:gap-10">
            <div className="relative aspect-[3/2]"><Image src="/images/technology/controller-wireless-concept-20260918.webp" alt={copy.connected.imageAlt} fill className="object-contain" sizes="(max-width: 1023px) 90vw, 45vw" /></div>
            <div>
              <div className="divide-y divide-[#d7dcda] border-y border-[#bfc7c4]">{copy.connected.features.map(([title, description], i) => { const Icon = featureIcons[i]; return <div key={title} className="flex gap-4 py-4"><Icon className="mt-1 h-5 w-5 shrink-0 text-[#8c7200]" /><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-[#68716f]">{description}</p></div></div>})}</div>
              <p className="mt-3 text-xs leading-5 text-[#68716f]">{copy.connected.validation}</p>
            </div>
          </div>
        </div>
      </section>
      <section id="maintenance" className="tech-section">
        <div className="container-custom">
          <p className="tech-kicker">04 / Maintenance</p>
          <h2 className="tech-heading">{copy.maintenance.title}</h2>
          <p className="tech-intro">{copy.maintenance.intro}</p>
          <div className="mt-4 border-t border-[#9fa8a5]">
            {copy.maintenance.items.map(([model, name, inspection, interval]) => <div key={model} className="grid gap-2 border-b border-[#d7dcda] py-4 sm:grid-cols-[170px_1fr_1fr] sm:gap-5"><h3 className="text-sm font-semibold">{model}<span className="ml-2 font-normal text-[#68716f] sm:ml-0 sm:block">{name}</span></h3><p className="text-sm leading-6 text-[#596361]">{inspection}</p><p className="text-sm leading-6 text-[#596361]">{interval}</p></div>)}
          </div>
          <p className="mt-3 text-xs leading-5 text-[#68716f]">{copy.maintenance.condition}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {parts.map(part => (
              <Link key={part.slug} href={`/products/${part.slug}`} className="group flex min-w-0 items-center gap-4 border-y border-[#d7dcda] py-3 sm:flex-col sm:items-start">
                <div className="relative h-20 w-24 shrink-0 sm:h-28 sm:w-full"><Image src={part.image} alt="" fill className="object-contain" sizes="(max-width: 639px) 96px, 240px" /></div>
                <span className="link-label break-keep text-sm font-semibold">{isKo ? part.name : part.nameEn}</span>
              </Link>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 border-l-2 border-gold-500 pl-3"><div><h3 className="text-sm font-semibold">{copy.maintenance.filter}</h3><p className="mt-1 text-sm leading-6 text-[#505b57]">{copy.maintenance.filterText}</p></div><Link href="/products/filter-drain" className="tech-link link-label">{copy.detail}</Link></div>
        </div>
      </section>
      <section className="bg-[#eef3f0] py-6 sm:py-8">
        <div className="container-custom flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div><h2 className="text-xl font-bold">{copy.resources.title}</h2><p className="mt-2 text-sm leading-6 text-[#68716f]">{copy.resources.intro}</p></div>
          <div className="flex flex-wrap gap-3"><Link href="/downloads" className="btn-primary"><Download className="h-4 w-4" />{copy.resources.drawings}</Link><Link href="/contact" className="btn-secondary">{copy.resources.contact}</Link></div>
        </div>
      </section>
    </div>
  )
}

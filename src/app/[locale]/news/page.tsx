import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import JsonLd from '@/components/seo/JsonLd'
import { companyNewsItems, localizeCompanyNews } from '@/lib/companyNews'
import { createPageMetadata } from '@/lib/seo'
import { breadcrumbJsonLd, companyNewsCollectionJsonLd } from '@/lib/structuredData'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const isKo = locale === 'ko'

  return createPageMetadata({
    locale,
    path: '/news',
    title: isKo ? '언론보도 및 소식' : 'News and Press',
    description: isKo
      ? '워터비의 수질계측 기술 실증, 윌로펌프 협업, WATER KOREA 업무협약과 베트남 진출 관련 언론보도를 확인하세요.'
      : 'Read press coverage of Waterbee technology validation, Wilo Pump collaboration, WATER KOREA partnership and Vietnam market development.',
    keywords: isKo
      ? ['워터비 뉴스', '워터비 언론보도', '수질계측기 기업', '윌로펌프 워터비', '워터비 베트남']
      : ['Waterbee news', 'Waterbee press', 'water instrumentation company', 'Wilo Pump Waterbee'],
  })
}

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const isKo = locale === 'ko'
  const items = companyNewsItems.map((item) => localizeCompanyNews(item, locale))
  const newTab = isKo ? ' (새 탭)' : ' (opens in a new tab)'
  const [lead, ...archive] = items
  const years = Array.from(new Set(archive.map((item) => item.date.slice(0, 4))))

  return (
    <div className="min-h-screen bg-white pt-16 lg:pt-20">
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: isKo ? '홈' : 'Home' },
          { name: isKo ? '소식' : 'News', path: '/news' },
        ])}
      />
      <JsonLd data={companyNewsCollectionJsonLd(locale, companyNewsItems)} />

      <section className="page-intro">
        <div className="container-custom grid gap-2.5 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-10">
          <div>
            <div className="page-kicker">News &amp; Press</div>
            <h1 className="page-title">
              {isKo ? '워터비 소식' : 'Waterbee News'}
            </h1>
          </div>
          <div className="max-w-2xl">
            <p className="break-keep text-sm leading-6 text-[#505b57] sm:text-base sm:leading-7">
              {isKo
                ? '수질계측 기술 실증, 기업 협력과 국내외 사업 활동에 관한 워터비 소식.'
                : 'Press coverage of Waterbee technology validation, corporate collaboration and market development in Korea and abroad.'}
            </p>
          </div>
        </div>
      </section>

      <section className="scroll-mt-16 bg-[#edf3ef] py-7 sm:py-10 lg:scroll-mt-20" id={lead.id}>
        <div className="container-custom grid gap-4 lg:grid-cols-[130px_minmax(0,1fr)] lg:gap-8">
          <div className="min-w-0 text-sm font-semibold leading-6 text-[#3a594b]">
            <p>{isKo ? '최근 소식' : 'Latest news'}</p>
            <time className="tabular-nums" dateTime={lead.date}>{lead.date.replaceAll('-', '.')}</time>
          </div>
          <article className="min-w-0">
            <h2 className="max-w-[34ch] break-keep text-[26px] font-bold leading-tight sm:text-[36px]">{lead.title}</h2>
            <p className="mt-3 max-w-2xl break-keep text-base leading-7 text-[#3c5047]">{lead.summary}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4">
              <span className="text-sm text-[#3c5047]">{isKo ? '보도 원문' : 'Sources'}</span>
              <a href={lead.url} target="_blank" rel="noreferrer" className="tech-link link-label">{lead.publisher}<span className="sr-only">{newTab}</span></a>
              {lead.related?.map((source) => (
                <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="tech-link link-label">{isKo ? source.ko : source.en}<span className="sr-only">{newTab}</span></a>
              ))}
            </div>
          </article>
        </div>
      </section>
      <section className="site-band">
        <div className="container-custom">
          {years.map((year) => {
            const yearItems = archive.filter((item) => item.date.startsWith(year))

            return (
              <div key={year} className="grid gap-2.5 py-5 first:pt-0 lg:grid-cols-[130px_minmax(0,1fr)] lg:gap-8">
                <h2 className="text-2xl font-bold text-[#202725] lg:text-3xl">{year}</h2>
                <div className="border-t border-[#9fa8a5]">
                  {yearItems.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group grid gap-2 border-b border-[#dce1de] py-3.5 transition-colors hover:bg-[#f6f8f6] sm:grid-cols-[132px_minmax(0,1fr)] sm:gap-x-4 sm:px-2 sm:py-4"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-2 text-xs leading-5 text-[#505b57] sm:block">
                        <time dateTime={item.date}>{item.date.replaceAll('-', '.')}</time>
                        <div className="break-keep font-semibold text-[#695a1b]">{item.publisher}</div>
                        <div className="break-keep text-[#505b57]">{item.category}</div>
                      </div>
                      <div>
                        <h3 className="break-keep text-base font-semibold leading-6 text-[#202725] sm:text-lg"><span className="link-label">{item.title}</span></h3>
                        <p className="mt-1.5 break-keep text-sm leading-6 text-[#505b57]">{item.summary}</p>
                      </div>
                      <span className="sr-only">{newTab}</span>
                    </a>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

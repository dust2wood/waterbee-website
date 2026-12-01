import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { siteIdentity } from '@/lib/seo'

export default function CompanyIdentitySection({ locale }: { locale: string }) {
  const isKo = locale === 'ko'
  const facts = isKo
    ? [
        ['법인명', siteIdentity.legalName],
        ['법인 설립', '2021년 10월 5일'],
        ['주요 제품', '탁도·잔류염소·pH·전기전도도 계측기'],
        ['핵심 분야', '온라인 수질계측·현장 모니터링'],
      ]
    : [
        ['Company', 'Waterbee / 주식회사 워터비'],
        ['Incorporated', 'October 5, 2021'],
        ['Products', 'Turbidity, residual chlorine, pH and conductivity instruments'],
        ['Focus', 'Online water measurement and field monitoring'],
      ]

  return (
    <section className="site-band">
      <div className="container-custom grid gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
        <div>
          <div className="page-kicker">
            {isKo ? '회사 정보' : 'Company Identity'}
          </div>
          <h2 className="page-title max-w-xl">
            {isKo
              ? '수질계측기 개발·제조 기업, 워터비'
              : 'Waterbee, a water-quality instrumentation company'}
          </h2>
          <p className="mt-2 max-w-xl break-keep text-sm leading-6 text-[#505b57] sm:text-base">
            {isKo
              ? '센싱 원리부터 현장 제어·통신까지 자체 설계·제조'
              : 'In-house sensing, field control and communications design'}
          </p>

          <div className="mt-2 flex flex-wrap gap-x-5">
            <Link href="/technology" className="tech-link">
              {isKo ? '기술 근거 보기' : 'Explore the technology'}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/about" className="tech-link">
              {isKo ? '연혁·특허·인증 보기' : 'History, patents and certifications'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div>
          <dl className="border-t border-[#9fa8a5]">
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[minmax(74px,0.28fr)_minmax(0,1fr)] items-baseline gap-3 border-b border-[#dce1de] py-3">
                <dt className="text-xs font-semibold text-[#505b57]">{label}</dt>
                <dd className="break-keep text-sm font-semibold leading-6 text-[#202725]">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <div className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8c7200]" />
              <p className="break-keep text-xs leading-6 text-[#596361]">
                {isKo ? siteIdentity.addressKo : siteIdentity.addressEn}
              </p>
            </div>
            <div className="flex gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8c7200]" />
              <p className="break-keep text-xs leading-6 text-[#596361]">
                {isKo
                  ? `사업자등록번호 ${siteIdentity.businessNumber}`
                  : `Business registration no. ${siteIdentity.businessNumber}`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

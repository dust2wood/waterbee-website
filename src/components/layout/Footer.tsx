'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

const navLinks = [
  { key: 'products', href: '/products' },
  { key: 'technology', href: '/technology' },
  { key: 'downloads', href: '/downloads' },
  { key: 'news', href: '/news' },
  { key: 'about', href: '/about' },
  { key: 'contact', href: '/contact' },
] as const

export default function Footer() {
  const t = useTranslations('footer')
  const tNav = useTranslations('nav')

  return (
    <footer className="bg-[#151a19] text-white">
      <div className="container-custom py-7 lg:py-9">
        <div className="grid gap-5 border-b border-white/20 pb-5 lg:grid-cols-[0.9fr_1.3fr] lg:gap-10">
          <div>
            <Image
              src="/images/logo-new.png"
              alt="WATERBEE"
              width={150}
              height={40}
              className="h-8 w-auto"
            />
            <p className="mt-3 max-w-md break-keep text-sm leading-6 text-[#d1dad5]">{t('description')}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-[minmax(120px,0.7fr)_minmax(230px,1.3fr)]">
            <nav>
              <div className="mb-2 text-xs font-bold uppercase text-[#f5c400]">{t('links')}</div>
              <ul className="grid grid-cols-3 gap-x-3 gap-y-2 sm:grid-cols-2">
                {navLinks.map((link) => (
                  <li key={link.key}>
                    <Link href={link.href} className="inline-flex min-h-8 items-center break-keep text-sm leading-5 text-[#d1dad5] transition-colors hover:text-white">
                      {tNav(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <div className="mb-2 text-xs font-bold uppercase text-[#f5c400]">{tNav('contact')}</div>
              <div className="space-y-1.5 text-sm leading-6 text-[#d1dad5]">
                <a href="tel:1555-3534" className="block hover:text-white">1555-3534</a>
                <a href="mailto:support@waterbee.co.kr" className="contact-email block hover:text-white">support@waterbee.co.kr</a>
                <p>{t('address_value')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 pt-4 text-xs leading-5 text-[#acb8b1] sm:flex-row sm:items-center sm:justify-between">
          <p>{t('copyright')}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <span>{t('business_number')} 291-87-02513</span>
            <Link href="/privacy" className="hover:text-white">{t('privacy')}</Link>
            <Link href="/terms" className="hover:text-white">{t('terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

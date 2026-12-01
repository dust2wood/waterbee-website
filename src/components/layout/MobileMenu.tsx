'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { clsx } from 'clsx'
import LanguageSwitcher from './LanguageSwitcher'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

const navItems = [
  { key: 'home', href: '/' },
  { key: 'products', href: '/products' },
  { key: 'technology', href: '/technology' },
  { key: 'downloads', href: '/downloads' },
  { key: 'news', href: '/news' },
  { key: 'about', href: '/about' },
] as const

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const t = useTranslations('nav')
  const isKo = useLocale() === 'ko'
  const pathname = usePathname()
  const drawer = useRef<HTMLElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab' || !drawer.current) return
      const elements = drawer.current.querySelectorAll<HTMLElement>('button, a[href]')
      const first = elements[0]
      const last = elements[elements.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onResize = () => { if (desktop.matches) onClose() }
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onResize)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onResize)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/45 lg:hidden"
            onClick={onClose}
          />
          <motion.aside
            ref={drawer}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={isKo ? '주 메뉴' : 'Main menu'}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
            className="fixed right-0 top-0 z-50 flex h-full w-[86vw] max-w-sm flex-col bg-white lg:hidden"
          >
            <div className="flex h-16 items-center justify-between border-b border-[#dce1de] px-5">
              <Image src="/images/logo-transparent.png" alt="WATERBEE" width={126} height={64} className="h-auto w-[112px]" />
              <button ref={closeButton} type="button" onClick={onClose} className="grid h-11 w-11 place-items-center text-[#303735]" aria-label={isKo ? '메뉴 닫기' : 'Close menu'}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
              <ul className="border-t border-[#dce1de]">
                {navItems.map((item) => (
                  <li key={item.key} className="border-b border-[#dce1de]">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={pathname === item.href ? 'page' : undefined}
                      className={clsx(
                        'flex min-h-12 items-center text-base font-semibold',
                        pathname === item.href ? 'text-[#8c7200]' : 'text-[#202725]',
                      )}
                    >
                      {t(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-[#dce1de] p-5">
              <div className="mb-5 flex items-center justify-between">
                <LanguageSwitcher />
                <a href="tel:1555-3534" className="text-sm font-semibold text-[#202725]">1555-3534</a>
              </div>
              <Link href="/contact" onClick={onClose} className="btn-primary w-full">
                {t('contact')}
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

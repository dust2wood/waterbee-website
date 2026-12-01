import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

interface SectionTitleProps {
  badge?: string
  title: string
  subtitle?: string
  as?: 'h1' | 'h2'
  align?: 'left' | 'center' | 'right'
  className?: string
  titleClassName?: string
}

export default function SectionTitle({
  badge,
  title,
  subtitle,
  as: TitleTag = 'h2',
  align = 'center',
  className,
  titleClassName,
}: SectionTitleProps) {
  return (
    <div
      className={twMerge(clsx(
        'mb-12',
        align === 'center' && 'text-center',
        align === 'left' && 'text-left',
        align === 'right' && 'text-right',
        className,
      ))}
    >
      {badge && <div className={clsx('page-kicker', align === 'center' && 'justify-center', align === 'right' && 'justify-end')}>{badge}</div>}
      <TitleTag
        className={clsx(
          'page-title whitespace-pre-line',
          titleClassName,
        )}
      >
        {title}
      </TitleTag>
      {subtitle && (
        <p
          className={clsx(
            'mt-2 max-w-2xl break-keep text-sm leading-6 text-[#505b57] sm:text-base sm:leading-7',
            align === 'center' && 'mx-auto',
            align === 'left' && 'mx-0',
            align === 'right' && 'ml-auto',
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

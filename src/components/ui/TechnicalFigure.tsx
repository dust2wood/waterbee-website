'use client'

import { useId, useRef } from 'react'
import Image from 'next/image'
import { Maximize2, X } from 'lucide-react'

export default function TechnicalFigure({ src, alt, isKo, aspectRatio }: { src: string; alt: string; isKo: boolean; aspectRatio: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const labelId = useId()
  const zoom = isKo ? '구조도 확대' : 'Enlarge diagram'

  return (
    <figure className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
      <div className="relative h-[210px] sm:h-[255px] lg:h-[290px]">
        <Image src={src} alt={alt} fill className="object-contain" sizes="(max-width: 1023px) 90vw, 45vw" />
      </div>
      <figcaption className="flex justify-center">
        <button ref={trigger} type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#345447] hover:underline hover:underline-offset-4">
          <Maximize2 aria-hidden="true" className="h-4 w-4" />{zoom}
        </button>
      </figcaption>
      <dialog ref={dialog} aria-labelledby={labelId} onClose={() => trigger.current?.focus()} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }} className="m-auto w-[calc(100%_-_2rem)] max-w-[64rem] rounded-lg bg-white text-[#202725] backdrop:bg-[#101916]/70">
        <div className="px-3 pb-4 sm:px-5">
          <header className="flex items-center justify-between gap-3 py-1">
            <h2 id={labelId} className="break-keep text-sm font-semibold sm:text-base">{alt}</h2>
            <button type="button" onClick={() => dialog.current?.close()} className="grid h-11 w-11 shrink-0 place-items-center rounded-md hover:bg-[#edf3ef]" aria-label={isKo ? '닫기' : 'Close'}>
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </header>
          <div style={{ aspectRatio }} className="relative max-h-[min(65vh,640px)]">
            <Image src={src} alt={alt} fill className="object-contain" sizes="(max-width: 1024px) calc(100vw - 56px), 984px" loading="lazy" />
          </div>
        </div>
      </dialog>
    </figure>
  )
}

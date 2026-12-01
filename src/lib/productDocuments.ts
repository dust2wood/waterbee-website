export const productDocuments = {
  manuals: [
    {
      file: '/documents/WATERBEE_WBSC10-WBTU10_1CH_User_Manual_KO.pdf',
      models: ['wbsc10', 'wbtu10'],
      model: 'WBSC10 / WBTU10',
      title: '1채널 탁도계 사용자 설명서',
      titleEn: '1-channel turbidity meter user manual',
    },
    {
      file: '/documents/WATERBEE_WBSC10-WBFC10_1CH_User_Manual_KO.pdf',
      models: ['wbsc10', 'wbfc10'],
      model: 'WBSC10 / WBFC10',
      title: '1채널 잔류염소계 사용자 설명서',
      titleEn: '1-channel residual chlorine analyzer user manual',
    },
  ],
  communication: [
    {
      file: '/documents/WATERBEE_WBSC10_RS485_Modbus_RTU_KO.pdf',
      models: ['wbsc10', 'wbtu10', 'wbfc10'],
      model: 'WBSC10',
      title: 'RS-485 / Modbus RTU 통신 안내서',
      titleEn: 'RS-485 / Modbus RTU protocol guide',
    },
  ],
}

export const catalogueDocuments = [
  {
    path: '/documents/waterbee-instrument-catalogue',
    title: '수질계측기 카탈로그',
    titleEn: 'Water quality instruments',
    description: '컨트롤러 · 탁도 · 잔류염소 · pH · 전기전도도',
    descriptionEn: 'Controller, turbidity, residual chlorine, pH and conductivity',
    image: '/images/products/wbsc10-front.png',
    product: '/products#instrumentation',
  },
  {
    path: '/documents/waterbee-filter-drain-catalogue',
    title: '스마트 여과드레인 카탈로그',
    titleEn: 'Smart filter-drain system',
    description: '정밀여과 · 전후단 계측 · 자동 배수',
    descriptionEn: 'Precision filtration, upstream and downstream measurement, and automatic drainage',
    image: '/images/installations/filter-drain-cheonan-20260917.webp',
    product: '/products/filter-drain',
  },
] as const

export function getProductDocuments(slug?: string, isKo = true) {
  const { manuals, communication } = productDocuments
  const matchesProduct = (document: { models: string[] }) => !slug || document.models.includes(slug)
  const unified = {
    file: `/documents/waterbee-user-manual-${isKo ? 'ko' : 'en'}.pdf`,
    models: ['wbsc10', 'wbtu10', 'wbfc10', 'wbph10', 'wbec10'],
    model: isKo ? '1채널·2채널' : '1- and 2-channel models',
    title: '수질계측기 통합 사용설명서',
    titleEn: 'Water quality instruments user manual',
    language: isKo ? 'ko' : 'en',
  }

  return {
    manuals: [unified, ...manuals.map(document => ({ ...document, language: 'ko' }))].filter(matchesProduct),
    communication: communication.filter(matchesProduct).map(document => ({ ...document, language: 'ko' })),
  }
}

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

export function getProductDocuments(slug?: string) {
  const { manuals, communication } = productDocuments
  const matchesProduct = (document: { models: string[] }) => !slug || document.models.includes(slug)

  return { manuals: manuals.filter(matchesProduct), communication: communication.filter(matchesProduct) }
}

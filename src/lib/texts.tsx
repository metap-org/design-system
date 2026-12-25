import * as React from 'react'

/** What components say by themselves, mostly to a screen reader. */
export interface UiTexts {
  increase: string
  decrease: string
  close: string
  previous: string
  next: string
  previousPage: string
  nextPage: string
  loading: string
}

const VIETNAMESE: UiTexts = {
  increase: 'Tăng',
  decrease: 'Giảm',
  close: 'Đóng',
  previous: 'Trước',
  next: 'Sau',
  previousPage: 'Trang trước',
  nextPage: 'Trang sau',
  loading: 'Đang tải...',
}

const Texts = React.createContext(VIETNAMESE)

/** Gives the components below it another language than Vietnamese. */
export function UiTextsProvider({ texts, children }: { texts: UiTexts; children: React.ReactNode }) {
  return <Texts.Provider value={texts}>{children}</Texts.Provider>
}

export const useUiTexts = () => React.useContext(Texts)

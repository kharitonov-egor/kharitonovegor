import { useCallback } from 'react'
import { useLang, type Localized } from './lang'

export const ui = {
  navSource: { en: 'source', ru: 'код сайта' },
  menu: { en: 'menu', ru: 'меню' },
  openMenu: { en: 'Open command menu', ru: 'Открыть меню команд' },
  terminalHint: { en: 'press ` for a terminal', ru: 'нажмите ` для терминала' },
  home: { en: 'home', ru: 'главная' },
  back: { en: 'Back home', ru: 'На главную' },
  now: { en: 'now', ru: 'сейчас' },
  probablyAsleep: { en: 'probably asleep', ru: 'наверное, сплю' },
  copied: { en: 'Copied', ru: 'Скопировано:' },
  bookCall: { en: 'Book a call', ru: 'Созвониться' },
  sectionGlance: { en: 'At a glance', ru: 'Коротко' },
  sectionExperience: { en: 'Experience', ru: 'Опыт' },
  sectionProjects: { en: 'Projects', ru: 'Проекты' },
  sectionTechx: { en: 'TechX Florida 2025', ru: 'TechX Florida 2025' },
} satisfies Record<string, Localized>

export type UiKey = keyof typeof ui

export function useT() {
  const { lang } = useLang()
  return useCallback((key: UiKey): string => ui[key][lang], [lang])
}

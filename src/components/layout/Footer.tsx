import { useTranslation } from 'react-i18next'
import { personal } from '@/data/personal'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-white/5 py-8 mt-20">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <span>© {new Date().getFullYear()} {t('name')}. {t('footer.builtWith')}</span>
        <div className="flex items-center gap-6">
          <a href={personal.linkedin} target="_blank" rel="noreferrer" className="hover:text-slate-300 transition-colors">LinkedIn</a>
          <a href={personal.telegram} target="_blank" rel="noreferrer" className="hover:text-slate-300 transition-colors">Telegram</a>
          <a href={`mailto:${personal.email}`} className="hover:text-slate-300 transition-colors">Email</a>
        </div>
      </div>
    </footer>
  )
}

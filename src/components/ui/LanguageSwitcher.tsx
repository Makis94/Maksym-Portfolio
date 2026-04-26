import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '@/i18n'
import { cn } from '@/utils/cn'

export function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const current = i18n.language.slice(0, 2)

  return (
    <div className="flex items-center gap-0.5 rounded-xl border border-white/10 p-1">
      {LANGUAGES.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => i18n.changeLanguage(code)}
          className={cn(
            'rounded-lg px-2.5 py-1 text-xs font-medium transition-all duration-200',
            current === code
              ? 'bg-violet-500/20 text-violet-300'
              : 'text-slate-500 hover:text-slate-300',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { cn } from '@/utils/cn'
import { useActiveSection } from '@/hooks/useActiveSection'
import { personal } from '@/data/personal'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'

const SECTION_IDS = ['about', 'projects', 'skills', 'contact'] as const

export function Navbar() {
  const { t } = useTranslation()
  const active = useActiveSection([...SECTION_IDS])

  const navItems = [
    { label: t('nav.about'), href: '#about', id: 'about' },
    { label: t('nav.projects'), href: '#projects', id: 'projects' },
    { label: t('nav.skills'), href: '#skills', id: 'skills' },
    { label: t('nav.contact'), href: '#contact', id: 'contact' },
  ]

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div className="mx-auto max-w-5xl px-6 py-4">
        <nav
          className="flex items-center justify-between rounded-2xl px-6 py-3"
          style={{
            background: 'rgba(15, 15, 25, 0.55)',
            backdropFilter: 'blur(28px) saturate(180%) brightness(105%)',
            WebkitBackdropFilter: 'blur(28px) saturate(180%) brightness(105%)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow: '0 1px 0 0 rgba(255,255,255,0.06) inset, 0 8px 32px rgba(0,0,0,0.35)',
          }}
        >
          <a href="#hero" className="text-sm font-semibold text-slate-100 tracking-tight hover:text-violet-400 transition-colors">
            <span className="text-slate-400 font-normal">{personal.headerTitle}</span>
            {' '}
            {personal.fullName}<span className="text-violet-400">.</span>
          </a>

          <ul className="hidden sm:flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    'relative px-4 py-2 text-sm rounded-xl transition-colors duration-200',
                    active === item.id ? 'text-violet-300' : 'text-slate-400 hover:text-slate-200',
                  )}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl bg-violet-500/15"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <a
              href={`mailto:${personal.email}`}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-500"
            >
              {t('nav.cta')}
            </a>
          </div>
        </nav>
      </div>
    </motion.header>
  )
}

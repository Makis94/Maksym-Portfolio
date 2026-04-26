import { motion, type Variants } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ArrowDown, Mail } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { LinkedinIcon, TelegramIcon } from '@/components/ui/GithubIcon'
import { personal } from '@/data/personal'

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
}

export function Hero() {
  const { t } = useTranslation()

  const socials = [
    { href: personal.linkedin, icon: LinkedinIcon, label: 'LinkedIn' },
    { href: personal.telegram, icon: TelegramIcon, label: 'Telegram' },
    { href: `mailto:${personal.email}`, icon: Mail, label: 'Email' },
  ]

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute top-2/3 left-1/4 w-[300px] h-[300px] rounded-full bg-cyan-500/10 blur-[100px]" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item} className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs text-violet-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500" />
              </span>
              {t('hero.badge')}
            </span>
          </motion.div>

          <motion.h1 variants={item} className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-100 mb-6">
            {t('hero.greeting')}{' '}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              {t('name')}
            </span>
          </motion.h1>

          <motion.p variants={item} className="text-xl sm:text-2xl font-medium text-slate-400 mb-4">
            {t('hero.role')}
          </motion.p>
          <motion.p variants={item} className="text-slate-500 max-w-xl mx-auto mb-10 leading-relaxed">
            {t('hero.tagline')}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <Button as="a" href="#projects" variant="primary">{t('hero.viewWork')}</Button>
            <Button as="a" href={personal.cv} variant="outline" target="_blank" rel="noreferrer">{t('hero.downloadCV')}</Button>
          </motion.div>

          <motion.div variants={item} className="flex items-center justify-center gap-5 mb-16">
            {socials.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition-all hover:border-violet-500/50 hover:text-violet-300 hover:bg-violet-500/10"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs text-slate-600 hover:text-slate-400 transition-colors"
        >
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ArrowDown size={16} />
          </motion.span>
        </motion.a>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Mail, Send } from 'lucide-react'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Button } from '@/components/ui/Button'
import { LinkedinIcon, TelegramIcon } from '@/components/ui/GithubIcon'
import { personal } from '@/data/personal'

export function Contact() {
  const { t } = useTranslation()

  const links = [
    { href: `mailto:${personal.email}`, icon: Mail, label: 'Email' },
    { href: personal.telegram, icon: TelegramIcon, label: 'Telegram' },
    { href: personal.linkedin, icon: LinkedinIcon, label: 'LinkedIn' },
  ]

  return (
    <section id="contact" className="py-24 max-w-3xl mx-auto px-6 text-center">
      <SectionTitle
        label={t('contact.label')}
        title={t('contact.title')}
        subtitle={t('contact.subtitle')}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-white/[0.1] bg-white/[0.05] p-10 mb-10"
      >
        <div className="flex justify-center mb-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/15 border border-violet-500/30">
            <Send size={28} className="text-violet-400" />
          </div>
        </div>

        <p className="text-slate-400 mb-8 leading-relaxed whitespace-pre-line">
          {t('contact.description')}
        </p>

        <Button as="a" href={`mailto:${personal.email}`} variant="primary" className="text-base px-8 py-4">
          <Mail size={18} />
          {t('contact.sendEmail')}
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-wrap justify-center gap-4"
      >
        {links.map(({ href, icon: Icon, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 rounded-xl border border-white/[0.1] bg-white/[0.05] px-5 py-3 text-sm text-slate-400 hover:border-violet-500/50 hover:text-violet-300 transition-all duration-200"
          >
            <Icon size={16} />
            {label}
          </a>
        ))}
      </motion.div>
    </section>
  )
}

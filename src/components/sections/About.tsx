import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { MapPin, Languages, Code2, Zap } from 'lucide-react'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { personal } from '@/data/personal'

export function About() {
  const { t } = useTranslation()

  const facts = [
    { icon: MapPin, label: t('about.facts.location'), value: personal.location },
    { icon: Languages, label: t('about.facts.languages'), value: t('about.facts.languagesValue') },
    { icon: Code2, label: t('about.facts.experience'), value: t('about.facts.experienceValue') },
    { icon: Zap, label: t('about.facts.focus'), value: t('about.facts.focusValue') },
  ]

  return (
    <section id="about" className="py-24 max-w-5xl mx-auto px-6">
      <SectionTitle label={t('about.label')} title={t('about.title')} subtitle={t('about.subtitle')} />

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex gap-5 items-stretch text-slate-400 leading-relaxed"
        >
          <img
            src="/avatar.jpg"
            alt="Maksym Ananchenko"
            className="w-36 shrink-0 rounded-2xl object-cover object-top shadow-lg shadow-black/40 ring-1 ring-white/10 self-stretch"
          />
          <div className="space-y-4">
            <p>{t('about.bio1')}</p>
            <p>{t('about.bio2')}</p>
            <p>{t('about.bio3')}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid grid-cols-2 gap-4"
        >
          {facts.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/[0.1] bg-white/[0.05] p-5 hover:border-violet-500/50 hover:bg-violet-500/10 transition-all duration-300"
            >
              <Icon size={20} className="text-violet-400 mb-3" />
              <p className="text-xs text-slate-500 mb-1">{label}</p>
              <p className="text-sm font-medium text-slate-200">{value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

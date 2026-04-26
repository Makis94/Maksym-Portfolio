import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { skills } from '@/data/skills'
import type { Skill } from '@/types'

const CATEGORIES: Skill['category'][] = ['frontend', 'backend', 'ai']

export function Skills() {
  const { t } = useTranslation()
  const levels = t('skills.levels', { returnObjects: true }) as string[]

  return (
    <section id="skills" className="py-24 max-w-5xl mx-auto px-6">
      <SectionTitle label={t('skills.label')} title={t('skills.title')} subtitle={t('skills.subtitle')} />

      <div className="grid sm:grid-cols-3 gap-8">
        {CATEGORIES.map((cat, ci) => (
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: ci * 0.12 }}
            className="rounded-2xl border border-white/[0.1] bg-white/[0.05] p-6"
          >
            <h3 className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-5">
              {t(`skills.categories.${cat}`)}
            </h3>
            <ul className="space-y-4">
              {skills.filter((s) => s.category === cat).map((skill, i) => (
                <li key={skill.name}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-200">{skill.name}</span>
                    <span className="text-slate-500 text-xs">{levels[skill.level]}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(skill.level / 5) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: ci * 0.1 + i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

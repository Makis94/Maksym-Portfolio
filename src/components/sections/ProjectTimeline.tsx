import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/Badge'
import { timelineProjects } from '@/data/projects'
import type { TimelineProject } from '@/types'

function TimelineCard({ project, delay }: { project: TimelineProject; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="relative bg-white/[0.04] border border-white/[0.08] rounded-xl p-4 hover:border-red-500/40 hover:bg-red-500/[0.04] transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <h4 className="text-sm font-semibold text-slate-100">{project.title}</h4>
        <span className="shrink-0 text-xs text-red-400/80 font-mono bg-red-500/[0.1] px-2 py-0.5 rounded-full">
          {project.period}
        </span>
      </div>
      <p className="text-xs text-slate-400 leading-relaxed mb-3">{project.description}</p>
      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Badge key={tag} className="text-[11px] px-1.5 py-0.5">{tag}</Badge>
        ))}
      </div>
    </motion.div>
  )
}

export function ProjectTimeline() {
  const { t } = useTranslation()

  return (
    <div className="mt-20">
      <div className="mb-10">
        <span className="text-xs font-semibold tracking-widest text-red-500 uppercase">
          {t('timeline.label')}
        </span>
        <h3 className="mt-2 text-2xl font-bold text-slate-100">{t('timeline.title')}</h3>
      </div>

      <div className="relative">
        {/* vertical red line */}
        <div className="absolute left-[27px] top-0 bottom-0 w-px bg-gradient-to-b from-red-600 via-red-600/60 to-transparent" />

        <div className="space-y-10">
          {timelineProjects.map((group, gi) => (
            <motion.div
              key={group.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: gi * 0.05 }}
              className="relative flex gap-6"
            >
              {/* year node */}
              <div className="relative flex flex-col items-center shrink-0">
                <div className="w-14 h-7 rounded-full bg-red-600 flex items-center justify-center z-10 shadow-lg shadow-red-900/40">
                  <span className="text-xs font-bold text-white tabular-nums">{group.year}</span>
                </div>
              </div>

              {/* projects */}
              <div className="flex-1 space-y-3 pb-2">
                {group.projects.map((project, pi) => (
                  <TimelineCard
                    key={project.id}
                    project={project}
                    delay={gi * 0.05 + pi * 0.06}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

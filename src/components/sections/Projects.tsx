import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ExternalLink } from 'lucide-react'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Badge } from '@/components/ui/Badge'
import { GithubIcon } from '@/components/ui/GithubIcon'
import { projects } from '@/data/projects'
import { ProjectTimeline } from '@/components/sections/ProjectTimeline'

export function Projects() {
  const { t } = useTranslation()

  return (
    <section id="projects" className="py-24 max-w-5xl mx-auto px-6">
      <SectionTitle
        label={t('projects.label')}
        title={t('projects.title')}
        subtitle={t('projects.subtitle')}
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative flex flex-col rounded-2xl border border-white/[0.1] bg-white/[0.05] p-6 hover:border-violet-500/50 hover:bg-violet-500/[0.08] transition-all duration-300 overflow-hidden"
          >
            <div className={`absolute top-0 inset-x-0 h-px rounded-t-2xl bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

            {project.image ? (
              <div className="mb-4 -mx-6 -mt-6 overflow-hidden rounded-t-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-40 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ) : (
              <div className={`mb-4 h-1.5 w-12 rounded-full bg-gradient-to-r ${project.gradient}`} />
            )}

            <h3 className="text-base font-semibold text-slate-100 mb-2">
              {t(`projects.items.${project.id}.title`)}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed flex-1 mb-4">
              {t(`projects.items.${project.id}.description`)}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}
            </div>

            <div className="flex items-center gap-3 mt-auto">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-200 transition-colors">
                  <GithubIcon size={14} /> {t('projects.code')}
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-violet-300 transition-colors">
                  <ExternalLink size={14} /> {t('projects.live')}
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <ProjectTimeline />
    </section>
  )
}

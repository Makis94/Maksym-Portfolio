import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface SectionTitleProps {
  label: string
  title: string
  subtitle?: string
  className?: string
}

export function SectionTitle({ label, title, subtitle, className }: SectionTitleProps) {
  return (
    <div className={cn('text-center mb-16', className)}>
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-block text-xs font-semibold uppercase tracking-widest text-violet-400 mb-4"
      >
        {label}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-400 max-w-xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

type Props = { eyebrow: string; title: ReactNode; description?: string; light?: boolean; centered?: boolean }

export default function SectionHeading({ eyebrow, title, description, light = false, centered = false }: Props) {
  return (
    <motion.div
      className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
    >
      <span className={`eyebrow ${light ? 'text-gold' : ''}`}>{eyebrow}</span>
      <h2 className={`mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl ${light ? 'text-white' : 'text-charcoal'}`}>{title}</h2>
      {description && <p className={`mt-5 max-w-xl text-base leading-7 ${light ? 'text-white/65' : 'text-stone-600'} ${centered ? 'mx-auto' : ''}`}>{description}</p>}
    </motion.div>
  )
}

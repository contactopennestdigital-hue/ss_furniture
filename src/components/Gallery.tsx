import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiX } from 'react-icons/fi'
import { galleryItems, imageUrl } from '../data'
import SectionHeading from './SectionHeading'

const filters = ['All', 'Bedroom', 'Living', 'Dining', 'Custom']

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState<number | null>(null)
  const filtered = galleryItems.filter((item) => filter === 'All' || item.category === filter)
  const selected = active === null ? null : filtered[active]
  const step = (direction: number) => setActive((current) => current === null ? null : (current + direction + filtered.length) % filtered.length)

  return (
    <section id="gallery" className="section-pad bg-warm">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="A little inspiration" title="Made for the moments that matter" description="A glimpse of the warmth, texture and thoughtful details that make a house feel like yours." />
          <div className="gallery-filters" aria-label="Filter gallery">
            {filters.map((item) => <button key={item} onClick={() => { setFilter(item); setActive(null) }} className={filter === item ? 'active' : ''}>{item}</button>)}
          </div>
        </div>
        <motion.div layout className="gallery-grid mt-12">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => <motion.button layout key={item.title} onClick={() => setActive(index)} className={`gallery-tile gallery-tile-${index % 5}`}
              initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .94 }} transition={{ duration: .3 }}>
              <img src={imageUrl(item.image, 1000)} alt={item.title} loading="lazy" />
              <span className="gallery-caption"><span>{item.category}</span><strong>{item.title}</strong></span>
              <span className="gallery-expand" aria-hidden>↗</span>
            </motion.button>)}
          </AnimatePresence>
        </motion.div>
      </div>
      <AnimatePresence>
        {selected && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
          <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close preview"><FiX /></button>
          <button className="lightbox-arrow left" onClick={(event) => { event.stopPropagation(); step(-1) }} aria-label="Previous image"><FiArrowLeft /></button>
          <motion.img key={selected.title} src={imageUrl(selected.image, 1800)} alt={selected.title} initial={{ scale: .96 }} animate={{ scale: 1 }} onClick={(event) => event.stopPropagation()} />
          <button className="lightbox-arrow right" onClick={(event) => { event.stopPropagation(); step(1) }} aria-label="Next image"><FiArrowRight /></button>
          <p>{selected.title}<span> · {selected.category}</span></p>
        </motion.div>}
      </AnimatePresence>
    </section>
  )
}

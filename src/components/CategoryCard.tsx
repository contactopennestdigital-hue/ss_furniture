import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { imageUrl, type FurnitureCategory } from '../data'

export default function CategoryCard({ category, index }: { category: FurnitureCategory; index: number }) {
  return (
    <motion.a href="#enquiry" className={`category-card category-card-${index % 4}`}
      initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}>
      <img src={imageUrl(category.image, 700)} alt={`${category.name} collection`} loading="lazy" />
      <div className="category-shade" />
      <div className="category-copy">
        <span className="category-tag">{category.tag}</span>
        <h3 className="font-display text-2xl">{category.name}</h3>
        <p>{category.description}</p>
        <span className="category-link">Explore collection <FiArrowUpRight /></span>
      </div>
    </motion.a>
  )
}

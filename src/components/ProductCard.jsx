import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ProductCard({ product, index }) {
  const Icon = product.icon
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), { stiffness: 180, damping: 22 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), { stiffness: 180, damping: 22 })

  function handleMove(event) {
    const bounds = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - bounds.left) / bounds.width - 0.5)
    y.set((event.clientY - bounds.top) / bounds.height - 0.5)
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
  }

  function resetTilt(event) {
    x.set(0)
    y.set(0)
    event.currentTarget.style.setProperty('--pointer-x', '50%')
    event.currentTarget.style.setProperty('--pointer-y', '50%')
  }

  return (
    <motion.div
      className={`product-card accent-${product.accent}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay: index * 0.09, ease: [0.2, 0.7, 0.2, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
    >
      <Link aria-label={`Explore ${product.name}`} className="product-card-link" to={`/${product.slug}`}>
        <div className="card-topline">
          <span className="card-index">/ {product.number}</span>
          <span className="card-icon"><Icon size={20} strokeWidth={1.6} /></span>
        </div>
        <div className="card-art" aria-hidden="true">
          <div className="card-art-ring card-art-ring-one" />
          <div className="card-art-ring card-art-ring-two" />
          <div className="card-art-orb"><Icon size={37} strokeWidth={1.25} /></div>
          <span className="card-art-dot" />
        </div>
        <div className="card-content">
          <span className="card-eyebrow">{product.eyebrow}</span>
          <h3>{product.name}</h3>
          <p>{product.short}</p>
          <span className="card-action">Explore product <span><ArrowUpRight size={15} /></span></span>
        </div>
        <MoveUpRight className="card-corner-arrow" size={18} strokeWidth={1.5} />
      </Link>
    </motion.div>
  )
}

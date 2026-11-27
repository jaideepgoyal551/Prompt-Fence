import { ArrowDown, ArrowLeft, ArrowUpRight, Check, MoveRight, ShieldCheck } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { products } from '../data/products'
import ProductPreview from '../components/ProductPreview'
import ProductJourney, { ProductFlow } from '../components/ProductJourney'

function FeatureRows({ features, accent }) {
  return (
    <div className="feature-rows">
      {features.map(([title, copy], index) => (
        <motion.article className="feature-row" key={title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.5, delay: index * 0.08 }}>
          <span className={`feature-index accent-${accent}`}>0{index + 1}</span>
          <div><h3>{title}</h3><p>{copy}</p></div>
          <Check size={16} className="feature-check" />
        </motion.article>
      ))}
    </div>
  )
}

function ProductHero({ product }) {
  const Icon = product.icon
  return (
    <section className={`product-hero product-hero-${product.accent}`}>
      <div className="product-hero-glow" />
      <div className="product-hero-grid" />
      <div className="product-hero-inner page-shell">
        <div className="product-hero-copy">
          <Link className="back-home" to="/"><ArrowLeft size={14} /> Back to PromptFence</Link>
          <motion.span className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}><span className="eyebrow-line" /> {product.eyebrow}</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.18, ease: [0.2, 0.7, 0.2, 1] }}>{product.name}<span>.</span></motion.h1>
          <motion.p className="product-hero-description" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.28 }}>{product.description}</motion.p>
          <motion.div className="product-hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
            <a className="button button-primary" href="#experience">Explore the experience <ArrowDown size={15} /></a>
            {['ai-bot', 'create-custom-ai'].includes(product.slug) && (
              <Link className="button button-quiet" to="/studio">Open chatbot studio <ArrowUpRight size={14} /></Link>
            )}
            <span className="product-build-status"><i /> CONCEPT EXPERIENCE</span>
          </motion.div>
          <div className="product-hero-proof"><span><ShieldCheck size={15} /> Security-led by design</span><i /><span>Part of the PromptFence suite</span></div>
        </div>
        <motion.div className="product-hero-emblem" initial={{ opacity: 0, scale: 0.8, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}>
          <div className="product-emblem-orbit emblem-orbit-one" /><div className="product-emblem-orbit emblem-orbit-two" />
          <div className={`product-emblem-core accent-${product.accent}`}><Icon size={62} strokeWidth={1.1} /></div>
          <div className="emblem-chip"><span><Check size={13} /></span> TRUST, IN CONTEXT</div>
          <span className="emblem-coordinate">PF / {product.number}</span>
        </motion.div>
      </div>
      <div className="product-hero-bottom page-shell"><span>PRODUCT / {product.number}</span><span>{product.metric} <i /> {product.metricLabel}</span></div>
    </section>
  )
}

function ProductExperience({ product }) {
  return (
    <section className="product-experience page-shell" id="experience">
      <div className="experience-heading">
        <div><span className="eyebrow"><span className="eyebrow-line" /> A CLOSER LOOK</span><h2>Designed around<br /><span>real confidence.</span></h2></div>
        <p>This is an early interface concept for {product.name}. The layout is interactive, but product services and live data aren’t connected yet.</p>
      </div>
      <div className={`experience-preview accent-${product.accent}`}><ProductPreview slug={product.slug} /></div>
      <div className="preview-caption"><span><i /> INTERACTIVE CONCEPT PREVIEW</span><span>Sample content only · no backend connection</span></div>
    </section>
  )
}

function ProductFeatures({ product }) {
  return (
    <section className="product-features page-shell">
      <div className="features-intro"><span className="eyebrow"><span className="eyebrow-line" /> THE DETAILS THAT MATTER</span><h2>Capability,<br /><em>with care.</em></h2><p>{product.short} Every interaction should help people understand what’s happening — and what comes next.</p></div>
      <FeatureRows features={product.features} accent={product.accent} />
    </section>
  )
}

function NextProduct({ product }) {
  const index = products.findIndex((item) => item.slug === product.slug)
  const next = products[(index + 1) % products.length]
  return (
    <section className="next-product page-shell">
      <span className="eyebrow"><span className="eyebrow-line" /> KEEP EXPLORING</span>
      <Link className={`next-product-link accent-${next.accent}`} to={`/${next.slug}`}>
        <span><small>NEXT IN THE SUITE / {next.number}</small><strong>{next.name}</strong></span>
        <span className="next-product-arrow"><MoveRight size={24} /></span>
      </Link>
      <Link className="all-products-link" to="/">Back to all four experiences <ArrowUpRight size={14} /></Link>
    </section>
  )
}

export default function ProductPage() {
  const { slug } = useParams()
  const product = products.find((item) => item.slug === slug)
  if (!product) return <Navigate to="/" replace />

  return (
    <main className="product-page">
      <ProductHero product={product} />
      <ProductExperience product={product} />
      <ProductJourney product={product} />
      <ProductFlow product={product} />
      <ProductFeatures product={product} />
      <NextProduct product={product} />
    </main>
  )
}

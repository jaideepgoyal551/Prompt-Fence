import { ArrowDown, ArrowRight, ArrowUpRight, Check, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Mascot from '../components/Mascot'
import ProductCard from '../components/ProductCard'
import ScrollStory from '../components/ScrollStory'
import { products } from '../data/products'

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-grain" />
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="hero-shell page-shell">
        <div className="hero-copy">
          <motion.div className="hero-announcement" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <span className="announcement-icon"><Sparkles size={13} /></span>
            <span>AI SECURITY, WITH INTENTION</span>
            <span className="announcement-divider" />
            <span className="announcement-status"><i /> IN THE MAKING</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}>
            Let AI move.<br /><span>Let trust</span> <em>lead.</em>
          </motion.h1>
          <motion.p className="hero-description" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.35 }}>
            A more thoughtful security layer for the AI you’re building — from the first prompt to the final answer.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.5 }}>
            <a className="button button-primary" href="#products">Discover PromptFence <ArrowDown size={15} /></a>
            <Link className="button button-quiet" to="/ai-bot">Meet the AI-Bot <ArrowUpRight size={15} /></Link>
          </motion.div>
          <motion.div className="hero-trust" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.75 }}>
            <span><Check size={13} /> Context-aware by design</span><i /><span><Check size={13} /> People stay in control</span>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.86, x: 28 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
          <div className="hero-visual-grid" />
          <div className="hero-visual-orbit orbit-a" />
          <div className="hero-visual-orbit orbit-b" />
          <div className="hero-visual-orbit orbit-c" />
          <div className="hero-visual-label label-top"><span /> YOUR AI, IN GOOD COMPANY</div>
          <Mascot className="mascot-hero" />
          <div className="floating-chip chip-threat"><span className="chip-icon chip-violet"><ShieldCheck size={15} /></span><span><strong>Context protected</strong><small>Trust, made visible</small></span><i /></div>
          <div className="floating-chip chip-score"><span className="score-gauge"><span>98</span></span><span><strong>Trust signal</strong><small>Sample · not live</small></span></div>
          <div className="hero-visual-label label-bottom">PROMPTFENCE <span>·</span> THE HUMAN LAYER</div>
        </motion.div>
        <div className="hero-side-note">A QUIETER KIND OF SECURITY <span>SCROLL TO FEEL IT</span></div>
      </div>
      <div className="hero-bottom-line page-shell"><span>01 — A MORE THOUGHTFUL AI FUTURE</span><span>DESIGNED TO MOVE WITH YOU <ArrowDown size={12} /></span></div>
    </section>
  )
}

function Introduction() {
  return (
    <section className="intro-section page-shell">
      <div className="intro-aside"><span className="eyebrow"><span className="eyebrow-line" /> A NEW WAY TO THINK ABOUT AI SECURITY</span><span className="intro-index">[ PF — 001 ]</span></div>
      <div className="intro-content">
        <p>AI should open up <span>possibility.</span><br />Security should make it <em>feel possible.</em></p>
        <div className="intro-bottom"><span>Meet the calm, considered layer between your AI and the world around it.</span><span className="intro-down"><ArrowDown size={15} /></span></div>
      </div>
    </section>
  )
}

function ProductSection() {
  return (
    <section className="products-section page-shell" id="products">
      <div className="section-heading">
        <div><span className="eyebrow"><span className="eyebrow-line" /> THE PROMPTFENCE SUITE</span><h2>Four ways to move<br /><span>forward, securely.</span></h2></div>
        <p>Focused tools for a more trusted AI journey. Find the part of your world that needs a little more confidence.</p>
      </div>
      <div className="products-grid">
        {products.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
      </div>
      <div className="product-note"><span className="note-dot" /> Four distinct experiences. One considered foundation. <Link to="/ai-bot">See how it works <ArrowRight size={14} /></Link></div>
    </section>
  )
}

function LastWord() {
  return (
    <section className="last-word-section">
      <div className="last-word-inner page-shell">
        <div className="last-word-orb"><div className="last-word-orb-core"><ShieldCheck size={30} strokeWidth={1.2} /></div><span /><span /></div>
        <span className="eyebrow"><span className="eyebrow-line" /> THE FUTURE ISN’T LESS AI</span>
        <h2>It’s more <em>intentional.</em></h2>
        <p>Build what’s next with security that keeps up — and people who stay in control.</p>
        <a className="button button-primary" href="#products">Find your starting point <ArrowUpRight size={15} /></a>
      </div>
      <div className="last-word-index">PROMPTFENCE / 2025—∞</div>
    </section>
  )
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Introduction />
      <ScrollStory />
      <ProductSection />
      <LastWord />
    </main>
  )
}

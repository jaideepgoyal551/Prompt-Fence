import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from './Brand'
import { products } from '../data/products'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Brand />
          <p className="footer-note">The security layer for AI<br />that moves at the speed of your ideas.</p>
        </div>
        <div className="footer-links">
          <span className="footer-heading">EXPLORE</span>
          <Link to="/">Home</Link>
          {products.map((product) => <Link key={product.slug} to={`/${product.slug}`}>{product.name}</Link>)}
        </div>
        <div className="footer-outro">
          <span className="eyebrow"><span className="eyebrow-line" /> A SAFER WAY FORWARD</span>
          <p>Build boldly.<br /><span>Stay considered.</span></p>
          <Link to="/ai-bot" className="text-link">Explore PromptFence <ArrowUpRight size={16} /></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} PromptFence</span>
        <span>Designed for a more thoughtful AI future.</span>
        <span className="footer-status"><i /> CONCEPT PREVIEW</span>
      </div>
    </footer>
  )
}

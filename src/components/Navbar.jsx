import { useEffect, useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { products } from '../data/products'
import Brand from './Brand'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setProductsOpen(false)
  }, [location.pathname])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-is-open' : ''}`}>
      <div className="nav-shell">
        <Brand />
        <nav className={`nav-links${menuOpen ? ' nav-links-open' : ''}`} aria-label="Main navigation">
          <NavLink className={({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`} end to="/">
            Home
          </NavLink>
          <NavLink className={({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`} to="/studio">
            Studio
          </NavLink>
          <div className="nav-products-wrap" onMouseEnter={() => setProductsOpen(true)} onMouseLeave={() => setProductsOpen(false)}>
            <button
              aria-expanded={productsOpen}
              className={`nav-link products-trigger${productsOpen ? ' nav-link-active' : ''}`}
              onClick={() => setProductsOpen((open) => !open)}
              type="button"
            >
              Products <ChevronDown size={14} strokeWidth={1.8} />
            </button>
            <div className={`products-popover${productsOpen ? ' products-popover-open' : ''}`}>
              <span className="popover-label">THE PROMPTFENCE SUITE</span>
              {products.map((product) => (
                <Link className="popover-item" key={product.slug} to={`/${product.slug}`}>
                  <span className={`popover-icon accent-${product.accent}`}><product.icon size={16} /></span>
                  <span>{product.name}</span>
                  <ArrowUpRight size={14} className="popover-arrow" />
                </Link>
              ))}
            </div>
          </div>
          <Link className="nav-link nav-mobile-cta" to="/studio">
            Build a bot <ArrowUpRight size={15} />
          </Link>
        </nav>
        <Link className="button button-small nav-cta" to="/studio">
          Build a bot <ArrowUpRight size={14} />
        </Link>
        <button
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  )
}

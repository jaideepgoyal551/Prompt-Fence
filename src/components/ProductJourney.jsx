import { useLayoutEffect, useRef } from 'react'
import { ArrowDown, Check, MoveDown, ShieldCheck } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ProductJourney({ product }) {
  const sectionRef = useRef(null)
  const Icon = product.icon

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const context = gsap.context(() => {
      const chapters = gsap.utils.toArray('.journey-chapter')
      const orb = section.querySelector('.journey-orb')
      const rings = gsap.utils.toArray('.journey-orbit')
      const bolt = section.querySelector('.journey-bolt')
      const flash = section.querySelector('.journey-flash')
      const signal = section.querySelector('.journey-signal')
      const descent = () => Math.min(window.innerHeight * 0.3, window.innerWidth <= 760 ? 190 : 270)

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(chapters, { autoAlpha: 0 })
        gsap.set(chapters[0], { autoAlpha: 1 })
        return
      }

      gsap.set(chapters, { autoAlpha: 0, y: 22 })
      gsap.set(chapters[0], { autoAlpha: 1, y: 0 })
      gsap.set(bolt, { autoAlpha: 0.28, scale: 0.82, transformOrigin: 'center' })
      gsap.set(flash, { autoAlpha: 0 })

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.22,
          invalidateOnRefresh: true,
        },
      })

      timeline
        .to(orb, { xPercent: 9, y: () => descent() * 0.4, rotation: 12, scale: 1.05, duration: 0.8 })
        .to(rings, { rotation: 86, scale: 1.12, duration: 0.8 }, 0)
        .to(signal, { y: 30, duration: 0.8 }, 0)
        .to(chapters[0], { autoAlpha: 0, y: -20, duration: 0.12 }, 0.68)
        .to(chapters[1], { autoAlpha: 1, y: 0, duration: 0.14 }, 0.76)
        .to(orb, { xPercent: -7, y: () => descent() * 0.75, rotation: -9, scale: 0.96, duration: 0.8 }, 0.8)
        .to(rings, { rotation: 184, scale: 1.24, duration: 0.8 }, 0.8)
        .to(signal, { y: 66, duration: 0.8 }, 0.8)
        .to(chapters[1], { autoAlpha: 0, y: -20, duration: 0.12 }, 1.48)
        .to(chapters[2], { autoAlpha: 1, y: 0, duration: 0.14 }, 1.56)
        .to(orb, { xPercent: 0, y: () => descent(), rotation: 0, scale: 0.88, duration: 0.8 }, 1.6)
        .to(rings, { rotation: 276, scale: 1.36, duration: 0.8 }, 1.6)
        .to(signal, { y: 96, duration: 0.8 }, 1.6)

      const lightningBeats = [0.6, 1.35, 2.05]
      lightningBeats.forEach((time) => {
        timeline
          .to(bolt, { autoAlpha: 1, scale: 1.14, duration: 0.045 }, time)
          .to(flash, { autoAlpha: 0.28, duration: 0.05 }, time)
          .to(bolt, { autoAlpha: 0.28, scale: 0.82, duration: 0.16 }, time + 0.1)
          .to(flash, { autoAlpha: 0, duration: 0.16 }, time + 0.12)
      })

      ScrollTrigger.refresh()
      return () => timeline.scrollTrigger?.kill()
    }, section)

    return () => context.revert()
  }, [product.slug])

  return (
    <section className={`journey-scroll product-hero-${product.accent}`} ref={sectionRef}>
      <div className="journey-stage">
        <div className="journey-grid" aria-hidden="true" />
        <div className="journey-heading">
          <span className="eyebrow"><span className="eyebrow-line" /> HOW IT COMES TOGETHER</span>
          <h2>One considered step<br /><span>at a time.</span></h2>
        </div>
        <div className="journey-copy-stack" aria-live="polite">
          {product.journey.map((step, index) => (
            <article className={`journey-chapter${index === 0 ? ' journey-chapter-first' : ''}`} key={step.kicker}>
              <span className="journey-kicker">{step.kicker}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
              <div className="journey-check"><Check size={14} /> {step.signal}</div>
            </article>
          ))}
        </div>
        <div className="journey-visual" aria-hidden="true">
          <div className="journey-flash" />
          <div className="journey-orbit journey-orbit-one" />
          <div className="journey-orbit journey-orbit-two" />
          <div className="journey-orbit journey-orbit-three" />
          <div className="journey-bolt"><svg viewBox="0 0 100 150" fill="none"><path d="M58 4 27 66h23L36 145l40-66H54L78 4H58Z" fill="url(#journey-bolt-fill)" stroke="#F0FFFF" strokeWidth="3" strokeLinejoin="round" /><defs><linearGradient id="journey-bolt-fill" x1="52" y1="4" x2="52" y2="145" gradientUnits="userSpaceOnUse"><stop stopColor="#FFFFFF" /><stop offset=".4" stopColor="#72E9FF" /><stop offset="1" stopColor="#A18BFF" /></linearGradient></defs></svg></div>
          <div className={`journey-orb accent-${product.accent}`}><Icon size={55} strokeWidth={1.2} /></div>
          <div className="journey-signal"><span className="journey-signal-icon"><ShieldCheck size={15} /></span><span><b>IN CONTEXT</b><small>{product.metricLabel}</small></span><i /></div>
          <span className="journey-coordinate">PF / {product.number} <span>● ACTIVE PREVIEW</span></span>
          <div className="journey-scroll-hint"><MoveDown size={13} /> KEEP SCROLLING</div>
        </div>
      </div>
    </section>
  )
}

export function ProductFlow({ product }) {
  return (
    <section className="product-flow page-shell">
      <div className="flow-heading">
        <div><span className="eyebrow"><span className="eyebrow-line" /> A CLEARER WAY THROUGH</span><h2>From first step<br /><span>to next action.</span></h2></div>
        <p>A simple product journey keeps the important details visible. This workflow illustrates the intended experience; it is not connected to a live service.</p>
      </div>
      <div className={`flow-steps accent-${product.accent}`}>
        {product.flow.map(([title, copy], index) => (
          <article className="flow-step" key={title}>
            <div className="flow-step-top"><span>STEP 0{index + 1}</span><span className="flow-step-icon">{index === 2 ? <ShieldCheck size={17} /> : <ArrowDown size={17} />}</span></div>
            <h3>{title}</h3>
            <p>{copy}</p>
            <div className="flow-track"><i style={{ animationDelay: `${index * 0.35}s` }} /></div>
          </article>
        ))}
      </div>
    </section>
  )
}

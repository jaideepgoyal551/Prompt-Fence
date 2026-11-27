import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { storyBeats } from '../data/products'
import Mascot from './Mascot'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollStory() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const context = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const hero = document.querySelector('.hero-section')
      const heroMascot = hero?.querySelector('.mascot-hero')
      const mascot = section.querySelector('.story-mascot')
      const mascotBody = mascot.querySelector('.mascot-body')
      const arms = mascot.querySelectorAll('.mascot-arm')
      const chapters = gsap.utils.toArray('.story-chapter')
      const rings = gsap.utils.toArray('.story-ring')
      const visual = section.querySelector('.story-visual')
      const bolts = gsap.utils.toArray('.story-lightning')
      const flashes = gsap.utils.toArray('.story-flash')
      const descent = () => Math.min(window.innerHeight * (window.innerWidth <= 760 ? 0.3 : 0.37), window.innerWidth <= 760 ? 260 : 335)
      const lightningBeats = [0.62, 1.42, 2.38, 3.32]

      if (reduced) {
        gsap.set(chapters, { autoAlpha: 0 })
        gsap.set(chapters[0], { autoAlpha: 1 })
        return
      }

      if (hero && heroMascot) {
        const heroFlight = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            endTrigger: section,
            end: 'top top',
            scrub: 0.25,
            invalidateOnRefresh: true,
          },
        })

        heroFlight
          .to(heroMascot, {
            y: () => section.offsetTop - hero.offsetTop + window.innerHeight * 0.3,
            x: 32,
            rotation: 8,
            scale: 0.82,
            ease: 'none',
            duration: 0.86,
          })
          .to(heroMascot, { autoAlpha: 0, duration: 0.14 }, 0.86)
      }

      gsap.set(chapters, { autoAlpha: 0, y: 28 })
      gsap.set(chapters[0], { autoAlpha: 1, y: 0 })
      gsap.set(bolts, { autoAlpha: 0.24, scale: 0.84, transformOrigin: 'center' })
      gsap.set(flashes, { autoAlpha: 0 })
      gsap.set(arms, { transformBox: 'fill-box', transformOrigin: '50% 12%' })

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
          invalidateOnRefresh: true,
        },
      })

      timeline
        .fromTo(mascot, { y: -70, rotation: -5, scale: 0.88 }, { y: 0, rotation: 0, scale: 1, duration: 0.48 }, 0)
        .to(mascot, { xPercent: -12, y: () => descent() * 0.26, rotation: -7, scale: 0.94, duration: 0.8 })
        .to(mascotBody, { y: -7, rotation: -2, duration: 0.22, yoyo: true, repeat: 1 }, 0.2)
        .to(arms[0], { rotation: -18, duration: 0.25, yoyo: true, repeat: 1 }, 0.16)
        .to(arms[1], { rotation: 18, duration: 0.25, yoyo: true, repeat: 1 }, 0.16)
        .to(chapters[0], { autoAlpha: 0, y: -22, duration: 0.16 }, 0.76)
        .to(chapters[1], { autoAlpha: 1, y: 0, duration: 0.18 }, 0.84)
        .to(mascot, { xPercent: 9, y: () => descent() * 0.58, rotation: 7, scale: 1.06, duration: 0.8 }, 1)
        .to(mascotBody, { y: -9, rotation: 2, duration: 0.22, yoyo: true, repeat: 1 }, 1.24)
        .to(arms[0], { rotation: 17, duration: 0.25, yoyo: true, repeat: 1 }, 1.18)
        .to(arms[1], { rotation: -17, duration: 0.25, yoyo: true, repeat: 1 }, 1.18)
        .to(visual, { scale: 1.08, rotation: 5, xPercent: 2, duration: 0.8 }, 1)
        .to(rings, { scale: 1.45, rotation: 40, opacity: 0.22, duration: 0.8 }, 1)
        .to(chapters[1], { autoAlpha: 0, y: -22, duration: 0.16 }, 1.76)
        .to(chapters[2], { autoAlpha: 1, y: 0, duration: 0.18 }, 1.84)
        .to(mascot, { xPercent: -15, y: () => descent() * 0.84, rotation: -6, scale: 0.99, duration: 0.8 }, 2)
        .to(mascotBody, { y: -7, rotation: -1, duration: 0.22, yoyo: true, repeat: 1 }, 2.24)
        .to(arms[0], { rotation: -15, duration: 0.24, yoyo: true, repeat: 1 }, 2.18)
        .to(arms[1], { rotation: 15, duration: 0.24, yoyo: true, repeat: 1 }, 2.18)
        .to(visual, { scale: 0.96, rotation: -4, xPercent: -1, duration: 0.8 }, 2)
        .to(section.querySelector('.mascot-shield'), { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.28 }, 2.2)
        .to(chapters[2], { autoAlpha: 0, y: -22, duration: 0.16 }, 2.76)
        .to(chapters[3], { autoAlpha: 1, y: 0, duration: 0.18 }, 2.84)
        .to(mascot, { xPercent: 0, y: () => descent(), rotation: 0, scale: 0.9, duration: 0.8 }, 3)
        .to(mascotBody, { y: -13, rotation: 0, duration: 0.3, yoyo: true, repeat: 1 }, 3.22)
        .to(arms[0], { rotation: 12, duration: 0.24, yoyo: true, repeat: 1 }, 3.18)
        .to(arms[1], { rotation: -12, duration: 0.24, yoyo: true, repeat: 1 }, 3.18)
        .to(visual, { scale: 1, rotation: 0, xPercent: 0, duration: 0.8 }, 3)

      lightningBeats.forEach((beat, index) => {
        const bolt = bolts[index % bolts.length]
        const flash = flashes[index % flashes.length]
        timeline
          .to(bolt, { autoAlpha: 1, scale: 1.12, duration: 0.045 }, beat)
          .to(flash, { autoAlpha: 0.32, duration: 0.045 }, beat)
          .to(bolt, { autoAlpha: 0.18, scale: 0.96, duration: 0.07 }, beat + 0.045)
          .to(bolt, { autoAlpha: 0.9, scale: 1.04, duration: 0.045 }, beat + 0.13)
          .to(bolt, { autoAlpha: 0.24, scale: 0.84, duration: 0.12 }, beat + 0.175)
          .to(flash, { autoAlpha: 0, duration: 0.16 }, beat + 0.13)
      })

      ScrollTrigger.refresh()

      return () => timeline.scrollTrigger?.kill()
    }, section)

    return () => context.revert()
  }, [])

  return (
    <section className="story-scroll" id="story" ref={sectionRef}>
      <div className="story-stage">
        <div className="story-grid" aria-hidden="true" />
        <div className="story-heading">
          <span className="eyebrow"><span className="eyebrow-line" /> A DIFFERENT KIND OF GUARDRAIL</span>
          <h2>Built to move<br />with <span>what’s next.</span></h2>
        </div>
        <div className="story-copy-stack" aria-live="polite">
          {storyBeats.map((beat, index) => (
            <article className={`story-chapter${index === 0 ? ' story-chapter-first' : ''}`} key={beat.kicker}>
              <span className="story-kicker">{beat.kicker}</span>
              <h3>{beat.title}<br /><span>{beat.copy}</span></h3>
              <p>{beat.scene}</p>
            </article>
          ))}
        </div>
        <div className="story-visual">
          <div className="story-ring story-ring-one" />
          <div className="story-ring story-ring-two" />
          <div className="story-visual-glow" />
          <div className="story-flash story-flash-one" />
          <div className="story-flash story-flash-two" />
          <div className="story-lightning story-lightning-one" aria-hidden="true">
            <svg viewBox="0 0 100 150" fill="none"><path d="M58 4 27 66h23L36 145l40-66H54L78 4H58Z" fill="url(#story-bolt-a)" stroke="#E9FEFF" strokeWidth="3.5" strokeLinejoin="round" /><defs><linearGradient id="story-bolt-a" x1="52" y1="4" x2="52" y2="145" gradientUnits="userSpaceOnUse"><stop stopColor="#F4FFFF" /><stop offset=".35" stopColor="#6DEBFF" /><stop offset="1" stopColor="#7A79FF" /></linearGradient></defs></svg>
          </div>
          <div className="story-lightning story-lightning-two" aria-hidden="true">
            <svg viewBox="0 0 100 150" fill="none"><path d="M58 4 27 66h23L36 145l40-66H54L78 4H58Z" fill="url(#story-bolt-b)" stroke="#FFFFFF" strokeWidth="3.5" strokeLinejoin="round" /><defs><linearGradient id="story-bolt-b" x1="52" y1="4" x2="52" y2="145" gradientUnits="userSpaceOnUse"><stop stopColor="#FFFFFF" /><stop offset=".38" stopColor="#B9A5FF" /><stop offset="1" stopColor="#66E5FF" /></linearGradient></defs></svg>
          </div>
          <div className="story-electric-particle particle-one" />
          <div className="story-electric-particle particle-two" />
          <div className="story-electric-particle particle-three" />
          <div className="story-mascot"><Mascot className="mascot-story" /></div>
          <div className="story-coordinate coordinate-top">PF / GUARDIAN <span>● ACTIVE</span></div>
          <div className="story-coordinate coordinate-bottom">SIGNAL SECURED <span>↗ 0.02ms</span></div>
        </div>
        <div className="story-progress" aria-hidden="true"><span>SCROLL TO EXPLORE</span><i /><i /><i /><i /></div>
      </div>
    </section>
  )
}

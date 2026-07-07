import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { researchAreas } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

function ExpertiseSVG({ type }) {
  const style = { width: '100%', height: '100%' }
  switch (type) {
    case 'mobile': return (
      <svg viewBox="0 0 120 60" style={style}>
        <g fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.7">
          {/* Phone Shell */}
          <rect x="42" y="2" width="36" height="56" rx="4" />
          {/* Notch & Button */}
          <line x1="54" y1="5" x2="66" y2="5" />
          <circle cx="60" cy="53" r="1.5" />
          {/* Screen Content Grid */}
          <rect x="46" y="10" width="28" height="38" fill="var(--ink)" opacity="0.1" />
          <rect x="50" y="14" width="20" height="8" rx="1" strokeWidth="0.6" />
          <rect x="50" y="26" width="8" height="8" rx="0.5" strokeWidth="0.6" />
          <rect x="62" y="26" width="8" height="8" rx="0.5" strokeWidth="0.6" />
          <line x1="50" y1="39" x2="70" y2="39" strokeWidth="0.6" />
          <line x1="50" y1="42" x2="64" y2="42" strokeWidth="0.6" />
          {/* Touch Gesture Indicator */}
          <circle cx="28" cy="25" r="4" stroke="var(--accent)" strokeDasharray="1 1" />
          <path d="M28 25 L 48 18" stroke="var(--accent)" strokeWidth="0.6" />
          <polygon points="48,18 43,18 46,21" fill="var(--accent)" stroke="none" />
        </g>
      </svg>
    )
    case 'backend': return (
      <svg viewBox="0 0 120 60" style={style}>
        <g fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.7">
          {/* Database Silo */}
          <path d="M80 12 C 80 8, 102 8, 102 12 M80 20 C 80 16, 102 16, 102 20 M80 28 C 80 24, 102 24, 102 28" />
          <rect x="80" y="12" width="22" height="24" rx="2" />
          {/* API Server Node */}
          <rect x="42" y="18" width="22" height="14" rx="1" fill="var(--ink)" opacity="0.18" />
          <text x="53" y="27" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" fill="currentColor" stroke="none">API</text>
          {/* Client Node */}
          <circle cx="14" cy="25" r="5" />
          {/* Flow Lines */}
          <path d="M20 25 L 40 25" strokeWidth="0.6" />
          <path d="M66 22 L 78 22" strokeWidth="0.6" strokeDasharray="2 2" />
          <path d="M78 28 L 66 28" strokeWidth="0.6" />
          {/* Network Loops */}
          <path d="M53 34 C 53 48, 14 48, 14 32" stroke="var(--accent)" strokeWidth="0.6" strokeDasharray="1 2" />
        </g>
      </svg>
    )
    case 'optimize': return (
      <svg viewBox="0 0 120 60" style={style}>
        <g fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.7">
          {/* Unoptimized Spike */}
          <path d="M10 50 L 30 50 L 38 12 L 44 48 L 56 48 L 64 36 L 70 50 L 110 50" strokeDasharray="2 2" />
          {/* Optimized Smooth Line */}
          <path d="M10 50 L 30 50 C 35 50, 37 40, 42 40 C 47 40, 49 50, 54 50 Q 72 50, 84 50 T 110 50" stroke="var(--accent)" strokeWidth="1.2" />
          {/* Micro Telemetry Circles */}
          <circle cx="42" cy="40" r="2.5" fill="var(--accent)" stroke="none" />
          <line x1="10" y1="52" x2="110" y2="52" strokeWidth="0.5" />
          {/* Core Threads */}
          <line x1="30" y1="20" x2="90" y2="20" />
          <circle cx="30" cy="20" r="1" fill="currentColor" />
          <circle cx="60" cy="20" r="1.5" fill="var(--accent)" stroke="none" />
          <circle cx="90" cy="20" r="1" fill="currentColor" />
        </g>
      </svg>
    )
    case 'ai': return (
      <svg viewBox="0 0 120 60" style={style}>
        <g fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.7">
          {/* Neural Network Nodes */}
          <circle cx="20" cy="18" r="3" />
          <circle cx="20" cy="42" r="3" />
          <circle cx="55" cy="12" r="3" />
          <circle cx="55" cy="30" r="3" fill="var(--accent)" stroke="var(--accent)" />
          <circle cx="55" cy="48" r="3" />
          <circle cx="90" cy="20" r="3" />
          <circle cx="90" cy="40" r="3" />
          {/* Synapses Lines */}
          <line x1="23" y1="18" x2="52" y2="12" strokeWidth="0.5" />
          <line x1="23" y1="18" x2="52" y2="30" strokeWidth="0.5" />
          <line x1="23" y1="42" x2="52" y2="30" strokeWidth="0.5" />
          <line x1="23" y1="42" x2="52" y2="48" strokeWidth="0.5" />
          <line x1="58" y1="12" x2="87" y2="20" strokeWidth="0.5" />
          <line x1="58" y1="30" x2="87" y2="20" stroke="var(--accent)" strokeWidth="0.8" />
          <line x1="58" y1="30" x2="87" y2="40" strokeWidth="0.5" />
          <line x1="58" y1="48" x2="87" y2="40" strokeWidth="0.5" />
          {/* Weight Bias Spark */}
          <circle cx="72" cy="25" r="1.5" fill="var(--accent)">
            <animate attributeName="cx" values="58;87" dur="2s" repeatCount="indefinite" />
            <animate attributeName="cy" values="30;20" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>
    )
    default: return null
  }
}

export default function Expertise() {
  const section = useRef(null)

  useGSAP(() => {
    gsap.from(section.current.querySelectorAll('.research-card'), {
      opacity: 0, y: 30, stagger: 0.1, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: section.current, start: 'top 75%' },
    })
  }, { scope: section })

  return (
    <section id="expertise" ref={section} className="section-base">
      <div className="sec-head">
        <div className="label">
          <span className="num" style={{ fontFamily: 'var(--font-serif)', fontSize: 36, fontWeight: 300, color: 'var(--ink)', letterSpacing: 0, fontVariationSettings: '"SOFT" 50' }}>02</span>
          Expertise Atlas
        </div>
        <h2>
          Four <span className="it">terrains</span> of software engineering - built to scale, optimized to perform.
        </h2>
      </div>

      <div className="research-grid-inner" style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 1, background: 'var(--rule)',
        border: '1px solid var(--rule)',
      }}>
        {researchAreas.map(area => (
          <motion.div
            key={area.idx}
            className="research-card"
            whileHover={{ backgroundColor: 'var(--paper-2)' }}
            style={{
              background: 'var(--paper)',
              padding: '32px 26px',
              position: 'relative',
              minHeight: 280,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              cursor: 'default',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.16em' }}>
                {area.idx}
              </div>
              <h3
                style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'var(--fs-title-xl)', lineHeight: 1.05, letterSpacing: '-0.015em', margin: '14px 0 12px', fontVariationSettings: '"SOFT" 30, "WONK" 1' }}
                dangerouslySetInnerHTML={{ __html: area.titleHtml }}
              />
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-detail)', lineHeight: 1.55, color: 'var(--muted)', margin: 0 }}>
                {area.desc}
              </p>
            </div>
            <div style={{ marginTop: 22, height: 70, display: 'flex', alignItems: 'flex-end' }}>
              <ExpertiseSVG type={area.svgType} />
            </div>
            <span style={{
              position: 'absolute', top: 18, right: 18,
              fontFamily: 'var(--font-mono)', fontSize: '8.5px', letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--accent)', border: '1px solid var(--accent)',
              padding: '3px 7px', borderRadius: 999,
            }}>
              {area.papers}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

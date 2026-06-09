import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import Nav from '../components/layout/Nav'
import Footer from '../components/layout/Footer'
import { projects, projectStats } from '../data/projects'

const FILTERS = [
  { key: 'all',     label: 'All',           count: projectStats.total },
  { key: 'mobile',  label: 'Mobile Apps',   count: projectStats.mobile },
  { key: 'backend', label: 'Backend APIs',  count: projectStats.backend },
  { key: 'optimize',label: 'Performance',   count: projectStats.optimize },
]

function ProjectRow({ pub, index }) {
  return (
    <motion.div
      layout
      className="pub-row-full"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      style={{
        display: 'grid',
        gridTemplateColumns: '60px 110px 1fr 240px 80px',
        gap: 24, padding: '24px 0',
        borderBottom: '1px solid var(--rule)',
        alignItems: 'baseline',
        transition: 'background 0.25s, padding-left 0.25s, padding-right 0.25s',
        cursor: 'default',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--paper-2)'; e.currentTarget.style.paddingLeft = '12px'; e.currentTarget.style.paddingRight = '12px' }}
      onMouseLeave={e => { e.currentTarget.style.background = ''; e.currentTarget.style.paddingLeft = '0'; e.currentTarget.style.paddingRight = '0' }}
    >
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em' }}>
        - {String(pub.id).padStart(2, '0')}.
      </div>
      <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 400, color: 'var(--ink)', fontVariationSettings: '"SOFT" 50', lineHeight: 1 }}>
        {pub.shortYear}
      </div>
      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '19.5px', lineHeight: 1.32, fontWeight: 400, color: 'var(--ink)' }}>
        <span style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--muted)', fontStyle: 'normal', marginBottom: 6, letterSpacing: '0.01em' }}>
          <b>{pub.client}</b>
        </span>
        <span dangerouslySetInnerHTML={{ __html: pub.titleHtml }} />
        <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--accent)', marginTop: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Stack: {pub.tech}
        </span>
      </div>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: '12.5px', color: 'var(--muted)', lineHeight: 1.45 }}>
        {pub.desc}
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
        {pub.badges.map(b => (
          <span key={b} style={{ border: '1px solid var(--moss)', color: 'var(--moss)', fontFamily: 'var(--font-mono)', fontSize: '8.5px', padding: '2px 6px', letterSpacing: '0.16em', textTransform: 'uppercase' }}>{b}</span>
        ))}
      </div>
    </motion.div>
  )
}

export default function ProjectsPage() {
  const [activeCat, setActiveCat] = useState('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return projects.filter(p => {
      const catMatch = activeCat === 'all' || p.cat === activeCat || (activeCat === 'mobile' && p.badges.includes('MOBILE'))
      const q = query.trim().toLowerCase()
      const textMatch = !q || (p.title + p.client + p.tech + String(p.year)).toLowerCase().includes(q)
      return catMatch && textMatch
    })
  }, [activeCat, query])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Nav />

      <main className="main-content" style={{ position: 'relative', zIndex: 5 }}>

        {/* Archive Header */}
        <div className="archive-head" style={{ padding: '130px 0 70px', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 60, alignItems: 'end' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', letterSpacing: '0.18em', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: 26, display: 'flex', gap: 8, alignItems: 'center' }}>
              <Link to="/" style={{ color: 'var(--muted)', textDecoration: 'none', borderBottom: '1px dotted var(--muted)' }}>← Index</Link>
              <span>/</span>
              <span>03 · Archive</span>
              <span>/</span>
              <span style={{ color: 'var(--ink)' }}>Projects</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 350, fontSize: 'clamp(56px, 8vw, 132px)', lineHeight: 0.92, letterSpacing: '-0.035em', margin: 0 }}>
              The complete<br />
              <span style={{ fontStyle: 'italic', color: 'var(--accent)', fontWeight: 300 }}>archive,</span><br />
              2018 - 2025.
            </h1>
          </div>

          <div style={{ borderTop: '1px solid var(--ink)', paddingTop: 18 }}>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.6, color: 'var(--ink-2)', margin: '0 0 14px', maxWidth: 460 }}>
              A technical journal of enterprise architectures, microservice backends, and performance-tuned mobile software deployed across fintech, transport logistics, and public sector inventory management systems.
            </p>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--muted)', letterSpacing: '0.12em', lineHeight: 1.9 }}>
              <div><b style={{ color: 'var(--ink)', fontWeight: 500, marginRight: 8 }}>GitHub</b> github.com/shubhadeep29</div>
              <div><b style={{ color: 'var(--ink)', fontWeight: 500, marginRight: 8 }}>LinkedIn</b> linkedin.com/in/shubhadeep29</div>
              <div><b style={{ color: 'var(--ink)', fontWeight: 500, marginRight: 8 }}>Location</b> Kolkata, India (Remote)</div>
              <div><b style={{ color: 'var(--ink)', fontWeight: 500, marginRight: 8 }}>Updated</b> 09 · 06 · 2026</div>
            </div>
          </div>
        </div>

        {/* Summary strip */}
        <div className="summary-strip" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', borderTop: '1px solid var(--ink)', borderBottom: '1px solid var(--ink)' }}>
          {[
            { v: `0${projectStats.mobile}`, l: 'Mobile Runtimes' },
            { v: `0${projectStats.backend}`, l: 'Backend Services' },
            { v: `0${projectStats.total}`, l: 'Total Shipped' },
            { v: '07+', l: 'Years Experience' },
          ].map((cell, i) => (
            <div key={i} style={{ padding: '24px 22px', borderRight: i < 3 ? '1px solid var(--rule)' : 0 }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 48, lineHeight: 0.92, fontWeight: 350 }}>
                {cell.v}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 10 }}>
                {cell.l}
              </div>
            </div>
          ))}
        </div>

        {/* Filter bar */}
        <div style={{ margin: '60px 0 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 30, flexWrap: 'wrap', borderBottom: '1px solid var(--rule)', paddingBottom: 22 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {FILTERS.map(f => (
              <button
                key={f.key}
                className={`filter-chip${activeCat === f.key ? ' active' : ''}`}
                onClick={() => setActiveCat(f.key)}
              >
                {f.label}
                <span className="count">{f.count}</span>
              </button>
            ))}
          </div>
          <div className="search-box">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
              <circle cx="6" cy="6" r="4.5" />
              <line x1="9.5" y1="9.5" x2="13" y2="13" />
            </svg>
            <input
              type="text"
              placeholder="Search client, stack, year…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Projects list */}
        {filtered.length > 0 ? (
          <AnimatePresence mode="popLayout">
            {filtered.map((pub, i) => <ProjectRow key={pub.id} pub={pub} index={i} />)}
          </AnimatePresence>
        ) : (
          <div style={{ padding: '60px 0', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.18em', color: 'var(--muted)', textTransform: 'uppercase' }}>
            - No matches in this archive -
          </div>
        )}

        {/* Bottom actions */}
        <div style={{ margin: '50px 0 100px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
          <a
            href="Shubhadeep_resume.md"
            download
            style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--paper)', background: 'var(--ink)', padding: '14px 22px', textDecoration: 'none', display: 'inline-flex', gap: 12, alignItems: 'center', border: '1px solid var(--ink)' }}
          >
            ↓ Download MD Resume
          </a>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            → Checkout code on{' '}
            <a
              href="https://github.com/shubhadeep29"
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--accent)', borderBottom: '1px dotted var(--accent)', textDecoration: 'none' }}
            >
              GitHub
            </a>
          </div>
        </div>
      </main>

      <Footer volume="03" entries="7 entries indexed" />
    </motion.div>
  )
}

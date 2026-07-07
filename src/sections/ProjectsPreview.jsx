import { Link } from 'react-router-dom'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects, projectStats } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

const PREVIEW_IDS = [7, 6, 5, 4]
const previewProjects = projects.filter(p => PREVIEW_IDS.includes(p.id))

export default function ProjectsPreview() {
  const section = useRef(null)

  useGSAP(() => {
    gsap.from(section.current.querySelectorAll('.pub-row-preview'), {
      opacity: 0, y: 20, stagger: 0.07, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: section.current, start: 'top 75%' },
    })
  }, { scope: section })

  return (
    <section id="projects" ref={section} className="section-base">
      <div className="sec-head">
        <div className="label">
          <span className="num" style={{ fontFamily: 'var(--font-serif)', fontSize: 36, fontWeight: 300, color: 'var(--ink)', letterSpacing: 0, fontVariationSettings: '"SOFT" 50' }}>03</span>
          Selected Projects
        </div>
        <h2>
          A working <span className="it">catalog</span> - four applications highlighted from a longer dev record.
        </h2>
      </div>

      {/* Stats row */}
      <div className="pub-intro-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, marginBottom: 50 }}>
        <div style={{ display: 'flex', gap: 30 }}>
          {[
            { v: `0${projectStats.mobile}`, l: 'Mobile Apps' },
            { v: `0${projectStats.backend}`, l: 'Backend APIs' },
            { v: `0${projectStats.total}`, l: 'Total Projects' },
          ].map(s => (
            <div key={s.l} style={{ borderTop: '2px solid var(--ink)', paddingTop: 8 }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 56, lineHeight: 0.9, fontWeight: 350, fontVariationSettings: '"SOFT" 50' }}>{s.v}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 6 }}>{s.l}</div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 'var(--fs-body)', lineHeight: 1.55, color: 'var(--ink-2)', margin: 0 }}>
          Products spanning Government Enterprise Resource Planning, UK and US online food delivery networks, Australian automotive rental platforms, and automated healthcare dashboards. Focused on <em>zero-lag rendering</em>, type safety, and monorepo modularity.
        </p>
      </div>

      {/* Preview list */}
      <div style={{ borderTop: '1px solid var(--ink)' }}>
        {previewProjects.map(pub => (
          <div
            key={pub.id}
            className="pub-row-preview"
            style={{
              display: 'grid',
              gridTemplateColumns: '60px 1fr 220px 110px',
              gap: 24, padding: '22px 0',
              borderBottom: '1px solid var(--rule)',
              alignItems: 'baseline',
              transition: 'background 0.25s, padding-left 0.25s, padding-right 0.25s',
              cursor: 'default',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--paper-2)'; e.currentTarget.style.paddingLeft = '12px'; e.currentTarget.style.paddingRight = '12px' }}
            onMouseLeave={e => { e.currentTarget.style.background = ''; e.currentTarget.style.paddingLeft = '0'; e.currentTarget.style.paddingRight = '0' }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em' }}>- {String(pub.id).padStart(2, '0')}.</div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--fs-title-md)', lineHeight: 1.32, fontWeight: 400, color: 'var(--ink)', fontVariationSettings: '"SOFT" 20' }} dangerouslySetInnerHTML={{ __html: pub.titleHtml }} />
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-title-sm)', color: 'var(--muted)', fontStyle: 'italic' }}>{pub.client}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.1em', textAlign: 'right', color: 'var(--ink)' }}>
              {pub.year}
              {pub.badges.includes('MOBILE') && (
                <span style={{ display: 'inline-block', border: '1px solid var(--moss)', color: 'var(--moss)', fontSize: '8.5px', padding: '2px 6px', marginLeft: 6, letterSpacing: '0.16em' }}>APP</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 40, display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'center' }}>
        <Link
          to="/projects"
          style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--paper)', background: 'var(--ink)', padding: '14px 22px', textDecoration: 'none', border: '1px solid var(--ink)', display: 'inline-flex', gap: 12, alignItems: 'center' }}
        >
          → Open the project archive <span style={{ color: 'var(--gold)' }}>/{projectStats.total}</span>
        </Link>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', letterSpacing: '0.16em', color: 'var(--muted)', textTransform: 'uppercase' }}>github.com/shubhadeep29</span>
      </div>
    </section>
  )
}

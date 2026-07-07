import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SystemGraph from '../components/decorative/SystemGraph'
import { teachingData } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const section = useRef(null)

  useGSAP(() => {
    gsap.from(section.current.querySelectorAll('.teach-item'), {
      opacity: 0, x: -20, stagger: 0.12, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: section.current, start: 'top 75%' },
    })
  }, { scope: section })

  return (
    <section id="experience" ref={section} className="section-base">
      <div className="sec-head">
        <div className="label">
          <span className="num" style={{ fontFamily: 'var(--font-serif)', fontSize: 36, fontWeight: 300, color: 'var(--ink)', letterSpacing: 0, fontVariationSettings: '"SOFT" 50' }}>05</span>
          Professional Journey
        </div>
        <h2>Monorepos in <span className="it">two regions,</span> remote software deployments globally.</h2>
      </div>

      <div className="teaching-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 80 }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.18em', color: 'var(--accent)', textTransform: 'uppercase', margin: '0 0 18px' }}>
            Appointments &amp; Roles
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {teachingData.appointments.map((a, i) => (
              <li
                key={i}
                className="teach-item"
                style={{
                  borderBottom: '1px solid var(--rule)',
                  padding: '18px 0',
                  display: 'grid',
                  gridTemplateColumns: '100px 1fr',
                  gap: 20,
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--accent)', paddingTop: 4 }}>
                  {a.period}
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'var(--fs-title-lg)', margin: '0 0 4px', lineHeight: 1.15, fontVariationSettings: '"SOFT" 30' }}>
                    {a.title} <span style={{ fontStyle: 'italic', color: 'var(--muted)', fontWeight: 300 }}>{a.subtitle}</span>
                  </h4>
                  <p style={{ margin: '4px 0 0', fontSize: 'var(--fs-detail)', color: 'var(--muted)', fontFamily: 'var(--font-sans)', lineHeight: 1.5 }}>
                    {a.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.18em', color: 'var(--accent)', textTransform: 'uppercase', margin: '40px 0 14px' }}>
            Core Engineering Toolkit
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, maxWidth: 560, marginBottom: 20 }}>
            {teachingData.toolkit.split(' · ').map(skill => (
              <span key={skill} style={{
                fontFamily: 'var(--font-mono)', fontSize: '10.5px',
                padding: '3px 8px', border: '1px solid var(--rule)',
                color: 'var(--ink-2)', background: 'var(--paper-2)',
                letterSpacing: '0.02em', textTransform: 'none'
              }}>
                {skill}
              </span>
            ))}
          </div>

          <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.18em', color: 'var(--accent)', textTransform: 'uppercase', margin: '20px 0 14px' }}>
            AI Engineering &amp; Tooling
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, maxWidth: 560 }}>
            {teachingData.aiToolkit.split(' · ').map(skill => (
              <span key={skill} style={{
                fontFamily: 'var(--font-mono)', fontSize: '10.5px',
                padding: '3px 8px', border: '1px solid var(--accent)',
                color: 'var(--accent)', background: 'transparent',
                letterSpacing: '0.02em', textTransform: 'none',
                fontWeight: 500
              }}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.18em', color: 'var(--accent)', textTransform: 'uppercase', margin: '0 0 18px' }}>
            Operations &amp; Node Map
          </h3>
          <SystemGraph />
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-detail)', color: 'var(--muted)', marginTop: 18, lineHeight: 1.55 }}>
            From high-load government ledger databases to CarPlay systems deployed across UK restaurant fleets and transaction networks in Australia and the US - a track record of globally distributed client engineering.
          </p>
        </div>
      </div>
    </section>
  )
}

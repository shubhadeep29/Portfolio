import { useState, useRef, useEffect } from 'react'

const CAREER_SHIPS = {
  Syscentric: [
    "Delivered PBGSBS state enterprise inventory ledger tracking 62+ lakh assets.",
    "Engineered Australian Car Rental dual apps (Admin/Staff/Client) with fleet sync.",
    "Integrated Google Maps real-time location telemetry into mobile dashboards.",
    "Implemented automated release scripts for Android & iOS App Stores."
  ],
  Foodhub: [
    "Shipped Apple CarPlay maps and Android Auto delivery telemetry.",
    "Architected monorepo codebase housing kitchen, POS, and driver applications.",
    "Optimized WebSockets real-time kitchen order dispatch ticket queues.",
    "Reduced mobile memory footprints by 18% during high-load UK dinner rush."
  ],
  Kartbites: [
    "Redesigned Stripe Terminal payment flow, cutting transaction drops by 30%.",
    "Optimized POS local database syncing (SQLite), saving 2s per checkout.",
    "Shipped interactive feedback surveys, increasing user replies by 25%.",
    "Polished layout grids and view rendering paths for a cleaner, lag-free UI."
  ]
}

export default function Runtime() {
  // Scene 1: JSI vs Bridge
  const [jsiActive, setJsiActive] = useState(true)
  const [particles, setParticles] = useState([])
  const [jsiStats, setJsiStats] = useState({ latency: '0.8ms', status: 'DIRECT JSI' })

  // Scene 2: Closures
  const [closureLogs, setClosureLogs] = useState([])
  const [counters, setCounters] = useState({ Syscentric: 0, Foodhub: 0, Kartbites: 0 })

  // Scene 3: Debounced Payments
  const [rawCalls, setRawCalls] = useState(0)
  const [debouncedCalls, setDebouncedCalls] = useState(0)
  const [isDebouncing, setIsDebouncing] = useState(false)
  const [debounceStatus, setDebounceStatus] = useState("Idle")
  const debounceTimerRef = useRef(null)

  // Particle animation loop for JSI
  useEffect(() => {
    if (particles.length === 0) return
    const frame = requestAnimationFrame(() => {
      setParticles(prev => prev
        .map(p => ({
          ...p,
          x: p.x + (jsiActive ? 6 : 2),
          y: p.y + Math.sin(p.x * 0.05) * 1.5
        }))
        .filter(p => p.x < 280)
      )
    })
    return () => cancelAnimationFrame(frame)
  }, [particles, jsiActive])

  const triggerJsiParticle = () => {
    setParticles(prev => [
      ...prev,
      { id: Date.now() + Math.random(), x: 20, y: 35 }
    ])
  }

  // Closure invocation logic
  const invokeClosure = (company) => {
    const currentCount = counters[company]
    const list = CAREER_SHIPS[company]
    if (currentCount >= list.length) {
      setClosureLogs(prev => [
        `[closure] ${company.toLowerCase()}() -> Out of items! Resetting closure context...`,
        ...prev
      ])
      setCounters(prev => ({ ...prev, [company]: 0 }))
      return
    }

    const item = list[currentCount]
    setClosureLogs(prev => [
      `[closure] ${company.toLowerCase()}() -> "${item}"`,
      ...prev
    ])
    setCounters(prev => ({ ...prev, [company]: currentCount + 1 }))
  }

  const resetClosures = () => {
    setCounters({ Syscentric: 0, Foodhub: 0, Kartbites: 0 })
    setClosureLogs([])
  }

  // Debounce click simulation
  const handlePaymentClick = () => {
    setRawCalls(prev => prev + 1)
    
    // Manage debounce logic
    setDebounceStatus("Debouncing...")
    setIsDebouncing(true)
    
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }

    debounceTimerRef.current = setTimeout(() => {
      setDebouncedCalls(prev => prev + 1)
      setDebounceStatus("Dispatched!")
      setIsDebouncing(false)
    }, 450)
  }

  return (
    <section id="runtime" className="section-base">
      <div className="sec-head">
        <div className="label">
          <span className="num" style={{ fontFamily: 'var(--font-serif)', fontSize: 36, fontWeight: 300, color: 'var(--ink)', letterSpacing: 0, fontVariationSettings: '"SOFT" 50' }}>04</span>
          Under the Hood
        </div>
        <h2>Engineering the <span className="it">runtime environment,</span> visualized through real interactive runtimes.</h2>
      </div>

      <div className="space-y-8" style={{ display: 'flex', flexDirection: 'column', gap: 60 }}>
        
        {/* Scene 1: JSI Thread */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              Scene 01 · The Thread Bridge
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--fs-title-xl)', fontWeight: 400, margin: '12px 0 8px' }}>
              React Native Bridge vs Direct JavaScript Interface (JSI)
            </h3>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-detail)', color: 'var(--muted)', lineHeight: 1.55 }}>
              Legacy React Native serialized JSON payloads asynchronously across threads. JSI binds C++ host objects directly to the JS runtime. Toggle JSI mode to send events and watch particles bypass queue bottlenecks.
            </p>
            <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
              <button
                className={`filter-chip ${!jsiActive ? 'active' : ''}`}
                onClick={() => {
                  setJsiActive(false)
                  setJsiStats({ latency: '18.4ms', status: 'ASYNC BRIDGE QUEUE' })
                }}
              >
                Legacy Bridge
              </button>
              <button
                className={`filter-chip ${jsiActive ? 'active' : ''}`}
                onClick={() => {
                  setJsiActive(true)
                  setJsiStats({ latency: '0.6ms', status: 'C++ DIRECT JSI' })
                }}
              >
                Modern JSI
              </button>
            </div>
          </div>

          <div style={{ border: '1px solid var(--ink)', padding: 20, background: 'var(--paper-2)', position: 'relative' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--muted)', marginBottom: 12 }}>
              THREAD VISUALIZER · LATENCY: <span style={{ color: 'var(--accent)' }}>{jsiStats.latency}</span> ({jsiStats.status})
            </div>
            
            <div style={{ height: 80, border: '1px dashed var(--rule)', background: 'var(--paper)', position: 'relative', overflow: 'hidden' }}>
              {/* Threads */}
              <div style={{ position: 'absolute', top: 12, left: 12, fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--muted)' }}>JS ENGINE</div>
              <div style={{ position: 'absolute', bottom: 12, left: 12, fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--muted)' }}>NATIVE UI</div>
              
              {/* Visualized path */}
              <svg style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
                {jsiActive ? (
                  /* Direct line */
                  <line x1="20" y1="40" x2="280" y2="40" stroke="var(--accent)" strokeWidth="1.5" />
                ) : (
                  /* Async Bridge Block */
                  <>
                    <line x1="20" y1="40" x2="140" y2="40" stroke="var(--ink)" strokeWidth="0.8" />
                    <line x1="160" y1="40" x2="280" y2="40" stroke="var(--ink)" strokeWidth="0.8" />
                    <rect x="135" y="25" width="20" height="30" fill="var(--ink)" />
                    <text x="145" y="42" fill="var(--paper)" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle">Q</text>
                  </>
                )}
                {/* Flow particles */}
                {particles.map(p => (
                  <circle key={p.id} cx={p.x} cy={40} r="3" fill="var(--accent)" />
                ))}
              </svg>
            </div>
            
            <button
              onClick={triggerJsiParticle}
              style={{
                marginTop: 14, width: '100%', fontFamily: 'var(--font-mono)',
                fontSize: 10, letterSpacing: '0.12em', padding: '10px 0',
                background: 'var(--ink)', color: 'var(--paper)', border: 'none',
                cursor: 'pointer'
              }}
            >
              DISPATCH EVENT (CLICK TO EMIT PARTICLE)
            </button>
          </div>
        </div>

        {/* Scene 2: Closures */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              Scene 02 · Lexical Closures
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--fs-title-xl)', fontWeight: 400, margin: '12px 0 8px' }}>
              Career Closures: Encapsulating shipped code features
            </h3>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-detail)', color: 'var(--muted)', lineHeight: 1.55 }}>
              A closure is the combination of a function bundled together with references to its surrounding state. Click an employer button below to invoke its private closure and reveal features Shubhadeep shipped.
            </p>
            <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
              {Object.keys(CAREER_SHIPS).map(comp => (
                <button
                  key={comp}
                  className="filter-chip"
                  onClick={() => invokeClosure(comp)}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: 'auto', padding: '10px 8px' }}
                >
                  <span style={{ fontSize: 9, color: 'var(--muted)' }}>invoke</span>
                  <span style={{ fontWeight: 500, marginTop: 4 }}>{comp.toLowerCase()}()</span>
                  <span style={{ fontSize: 9, marginTop: 4, color: 'var(--accent)' }}>
                    {counters[comp]}/{CAREER_SHIPS[comp].length} items
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ border: '1px solid var(--ink)', padding: 20, background: 'var(--paper-2)', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--muted)' }}>
                LEXICAL EVALUATION TERMINAL
              </div>
              <button
                onClick={resetClosures}
                style={{ background: 'none', border: 'none', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--accent)', cursor: 'pointer', borderBottom: '1px dotted var(--accent)' }}
              >
                reset()
              </button>
            </div>
            
            <div style={{
              height: 120, border: '1px solid var(--ink)', background: 'var(--ink)',
              color: 'var(--paper)', fontFamily: 'var(--font-mono)', fontSize: '10.5px',
              padding: 12, overflowY: 'auto', display: 'flex', flexDirection: 'column-reverse', gap: 6
            }}>
              {closureLogs.length === 0 ? (
                <span style={{ color: 'var(--muted)' }}>// Terminal idle. Click a company closure above...</span>
              ) : (
                closureLogs.map((log, i) => (
                  <div key={i} style={{ color: log.includes('Out') || log.includes('reset') ? 'var(--gold)' : 'var(--paper)' }}>
                    <span style={{ color: 'var(--accent)' }}>&gt;</span> {log}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Scene 3: Stripe terminal Debounce */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              Scene 03 · API Debounce
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--fs-title-xl)', fontWeight: 400, margin: '12px 0 8px' }}>
              Preventing transaction duplicate drops via terminal debounce
            </h3>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-detail)', color: 'var(--muted)', lineHeight: 1.55 }}>
              In fintech integrations, preventing duplicate payloads from double-clicking is critical. Rapidly press the payment button: raw clicks fire immediately, while the debounced dispatcher waits for 450ms of calm.
            </p>
            <button
              onClick={handlePaymentClick}
              style={{
                marginTop: 20, width: '100%', fontFamily: 'var(--font-mono)',
                fontSize: 11, letterSpacing: '0.14em', padding: '14px 0',
                background: 'var(--accent)', color: 'var(--paper)', border: 'none',
                cursor: 'pointer', fontWeight: 'bold'
              }}
            >
              PAYMENT TERMINAL TRIGGER (PRESS REPEATEDLY)
            </button>
          </div>

          <div style={{ border: '1px solid var(--ink)', padding: 20, background: 'var(--paper-2)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div style={{ border: '1px solid var(--rule)', padding: 16, background: 'var(--paper)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--muted)' }}>RAW EVENTS</div>
              <div style={{ fontSize: 44, fontFamily: 'var(--font-serif)', margin: '10px 0 4px', fontWeight: 300 }}>{rawCalls}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--muted)', textTransform: 'uppercase' }}>Fired immediately</div>
            </div>
            
            <div style={{ border: '1px solid var(--accent)', padding: 16, background: 'var(--paper)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--accent)' }}>DEBOUNCED FARES</div>
              <div style={{ fontSize: 44, fontFamily: 'var(--font-serif)', margin: '10px 0 4px', fontWeight: 300, color: 'var(--accent)' }}>{debouncedCalls}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--muted)', textTransform: 'uppercase' }}>
                Status: <span style={{ color: 'var(--accent)', fontWeight: 500 }}>{isDebouncing ? "Throttling..." : debounceStatus}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

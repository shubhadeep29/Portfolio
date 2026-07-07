export default function Footer({ volume, entries, year = 'MMXXVI' }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-big">
          S.<span className="it">Chowdhury</span>
          {volume ? ` · ${volume}` : ''}
        </div>
        <div className="footer-meta">
          <div>© {year} · Shubhadeep Chowdhury</div>
          {entries && <div>{entries}</div>}
          <div>Site v.01 · Drawn by hand &amp; algorithm</div>
          <div>Last updated 09.06.2026</div>
        </div>
      </div>
    </footer>
  )
}

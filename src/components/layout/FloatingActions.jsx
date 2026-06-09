import { useState, useEffect } from 'react'

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleShare = async () => {
    const shareData = {
      title: 'Shubhadeep Chowdhury — Senior Full-Stack AI Engineer',
      text: 'Checkout Shubhadeep Chowhury\'s Developer Portfolio!',
      url: window.location.href,
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch (err) {
        console.log('Error sharing:', err)
      }
    } else {
      // Fallback copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch (err) {
        console.log('Error copying to clipboard:', err)
      }
    }
  }

  const buttonStyle = {
    width: 44,
    height: 44,
    borderRadius: '50%',
    background: 'var(--paper)',
    border: '1px solid var(--ink)',
    color: 'var(--ink)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    position: 'relative',
    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
    outline: 'none',
  }

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 32,
        right: 32,
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        pointerEvents: 'auto',
      }}
    >
      {/* Toast Notification for Link Copied */}
      {copied && (
        <div
          style={{
            position: 'absolute',
            right: 54,
            bottom: 60,
            background: 'var(--ink)',
            color: 'var(--paper)',
            padding: '6px 12px',
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            border: '1px solid var(--ink)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          }}
        >
          Link Copied!
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919126667356?text=Hi%20Shubhadeep,%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect!"
        target="_blank"
        rel="noreferrer"
        style={buttonStyle}
        onMouseEnter={e => {
          e.currentTarget.style.background = '#25D366'
          e.currentTarget.style.borderColor = '#25D366'
          e.currentTarget.style.color = '#ffffff'
          e.currentTarget.style.transform = 'translateY(-3px)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'var(--paper)'
          e.currentTarget.style.borderColor = 'var(--ink)'
          e.currentTarget.style.color = 'var(--ink)'
          e.currentTarget.style.transform = 'translateY(0)'
        }}
        aria-label="Contact on WhatsApp"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.389 9.806-9.788.002-2.592-1.01-5.029-2.85-6.873-.18-.18-.36-.32-.57-.49-1.745-1.742-4.14-2.702-6.746-2.704-5.406 0-9.809 4.394-9.812 9.793-.001 1.545.362 3.033 1.054 4.373L1.086 20.89l4.896-1.282c1.3.709 2.583 1.054 3.738 1.052zM17.15 15.3c-.284-.142-1.68-.828-1.94-.923-.26-.095-.45-.142-.64.142-.19.285-.736.924-.9 1.09-.164.166-.328.188-.612.046-1.123-.563-2.203-1.045-3.08-1.802-.756-.653-1.265-1.46-1.413-1.714-.148-.255-.016-.393.126-.534.127-.128.284-.33.426-.496.143-.165.19-.283.285-.472.095-.19.047-.354-.024-.496-.07-.142-.64-1.542-.876-2.11-.23-.553-.463-.477-.64-.486-.164-.008-.353-.01-.542-.01-.19 0-.5.07-.762.354-.263.284-1.006.983-1.006 2.396 0 1.413 1.028 2.78 1.17 2.97.142.19 2.025 3.093 4.906 4.336.685.296 1.22.473 1.637.605.688.218 1.314.187 1.81.113.552-.082 1.68-.687 1.914-1.35.234-.663.234-1.23.165-1.35-.07-.118-.262-.187-.546-.328z" />
        </svg>
      </a>

      {/* Share Button */}
      <button
        onClick={handleShare}
        style={buttonStyle}
        onMouseEnter={e => {
          e.currentTarget.style.background = 'var(--accent)'
          e.currentTarget.style.borderColor = 'var(--accent)'
          e.currentTarget.style.color = 'var(--paper)'
          e.currentTarget.style.transform = 'translateY(-3px)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'var(--paper)'
          e.currentTarget.style.borderColor = 'var(--ink)'
          e.currentTarget.style.color = 'var(--ink)'
          e.currentTarget.style.transform = 'translateY(0)'
        }}
        aria-label="Share Portfolio"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
      </button>

      {/* Go to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          style={buttonStyle}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--accent)'
            e.currentTarget.style.borderColor = 'var(--accent)'
            e.currentTarget.style.color = 'var(--paper)'
            e.currentTarget.style.transform = 'translateY(-3px)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'var(--paper)'
            e.currentTarget.style.borderColor = 'var(--ink)'
            e.currentTarget.style.color = 'var(--ink)'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
          aria-label="Go to Top"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        </button>
      )}
    </div>
  )
}

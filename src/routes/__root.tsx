import { HeadContent, Outlet, Scripts, createRootRoute, Link, useRouter } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import '../styles.css'
import { Starfield } from '@/components/Starfield'
import { Maxx } from '@/components/Maxx'
import { AnimeSahil, NurseChar, DoctorChar, CompounderChar } from '@/components/Characters'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'ScientiaMed — Sahil Kumar Karna' },
    ],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
})

const PAGES = [
  { id: '/', label: 'Home' },
  { id: '/children', label: "Children's Wing" },
  { id: '/student', label: 'Student Wing' },
  { id: '/quiz', label: 'Quiz Matrix' },
  { id: '/research', label: 'Research Lab' },
]

function Greeting({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 800)
    const t2 = setTimeout(() => setPhase(2), 1600)
    const t3 = setTimeout(() => setPhase(3), 2400)
    const t4 = setTimeout(() => { onDone() }, 3200)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4) }
  }, [])
  return (
    <div style={{
      position:'fixed',inset:0,zIndex:300,
      background:'radial-gradient(ellipse at center, rgba(0,212,255,0.03) 0%, rgba(5,8,16,0.98) 70%)',
      display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',
      gap:'2rem',padding:'2rem',
    }}>
      <div style={{opacity:phase>=1?1:0,transform:phase>=1?'translateY(0)':'translateY(20px)',transition:'all 0.5s cubic-bezier(0.16,1,0.3,1)'}}>
        <AnimeSahil size={160}/>
      </div>
      <div style={{opacity:phase>=2?1:0,transition:'opacity 0.5s',textAlign:'center'}}>
        <div style={{fontSize:'2rem',fontWeight:800,marginBottom:'0.25rem'}}>
          Welcome to <span style={{background:'linear-gradient(135deg,#00d4ff,#7c3aed)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>ScientiaMed</span>
        </div>
        <div style={{color:'var(--text-dim)',fontSize:'0.9rem'}}>by Sahil Kumar Karna</div>
      </div>
      <div style={{opacity:phase>=3?1:0,transition:'opacity 0.5s',display:'flex',gap:'2rem',alignItems:'flex-end'}}>
        <div className="sm-char-wrap"><NurseChar/><span>Nurse</span></div>
        <div className="sm-char-wrap"><DoctorChar/><span>Doctor</span></div>
        <div className="sm-char-wrap"><CompounderChar/><span>Compounder</span></div>
      </div>
      <div style={{fontSize:'0.75rem',color:'var(--text-dim)',letterSpacing:'0.2em',opacity:phase>=3?0.6:0,transition:'opacity 0.5s',marginTop:'0.5rem'}}>
        LOADING KNOWLEDGE VAULT...
      </div>
    </div>
  )
}

function NavInner() {
  const router = useRouter()
  const pathname = router.state.location.pathname
  const [greeting, setGreeting] = useState(true)
  const [greetKey, setGreetKey] = useState(0)
  const prevPath = useState(pathname)[0]

  useEffect(() => {
    setGreeting(true)
    setGreetKey(k => k + 1)
  }, [pathname])

  return (
    <>
      {greeting && <Greeting key={greetKey} onDone={() => setGreeting(false)} />}
      <nav className="sm-nav">
        <Link to="/" className="sm-nav-logo">🏥 ScientiaMed</Link>
        <div className="sm-nav-links">
          {PAGES.map(p => (
            <Link
              key={p.id}
              to={p.id}
              className={`sm-nav-btn ${pathname === p.id ? 'active' : ''}`}
            >
              {p.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  )
}

function RootLayout() {
  return (
    <div className="sm-app">
      <Starfield />
      <NavInner />
      <Outlet />
      <Maxx />
    </div>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <canvas id="starfield" />
        {children}
        <Scripts />
      </body>
    </html>
  )
}

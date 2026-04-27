import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { EinsteinChar, HawkingChar, NewtonChar } from '@/components/Characters'
import { VIBE_DATA } from '@/lib/data'

export const Route = createFileRoute('/children')({
  component: ChildrenWing,
})

function KidCard({ q, a, icon }: { q: string; a: string; icon: string }) {
  const [revealed, setRevealed] = useState(false)
  return (
    <div className="sm-card" style={{cursor:'pointer',userSelect:'none'}} onClick={()=>setRevealed(r=>!r)}>
      <div style={{fontSize:'2rem',marginBottom:'0.75rem'}}>{icon}</div>
      <div className="sm-card-title">{q}</div>
      {revealed
        ? <div style={{color:'var(--green)',fontSize:'0.85rem',marginTop:'0.5rem',fontWeight:600}}>✅ {a}</div>
        : <div style={{color:'var(--sm-accent)',fontSize:'0.75rem',marginTop:'0.5rem'}}>Tap to reveal →</div>
      }
    </div>
  )
}

function ChildrenWing() {
  const [fact, setFact] = useState(0)
  const facts = [
    "Einstein failed his university entrance exam the first time. Try again!",
    "Hawking was given 2 years to live at 21. He lived to 76. Never give up.",
    "Newton discovered gravity during a plague lockdown. Quarantine = opportunity!",
    "The human body has ~37.2 trillion cells. You're basically a universe.",
    "Light takes 8 minutes to travel from the Sun to Earth. Science is fast!",
    "Mitochondria = powerhouse of the cell. Never forget this. Ever.",
  ]
  useEffect(() => {
    const id = setInterval(() => setFact(f => (f+1)%facts.length), 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="sm-page">
      <div className="sm-section">
        <div style={{textAlign:'center',marginBottom:'3rem'}}>
          <span className="sm-badge sm-badge-gold" style={{marginBottom:'1rem'}}>🧒 Children's Wing</span>
          <h2 className="sm-section-title">Meet the <span>Science Legends</span></h2>
          <p className="sm-section-sub">The goofiest, greatest minds in history — doing science experiments just for you!</p>
        </div>

        <div className="sm-grid-3" style={{marginBottom:'3rem'}}>
          <div className="sm-legend-card">
            <EinsteinChar/>
            <div className="sm-legend-name">Albert Einstein</div>
            <div style={{fontSize:'0.75rem',color:'var(--text-dim)',marginTop:'0.25rem'}}>Theoretical Physics · Germany/USA</div>
            <div className="sm-legend-joke">"Imagination is more important than knowledge." — Literally said this while sticking his tongue out 😜</div>
            <div style={{marginTop:'1rem',padding:'0.75rem',background:'rgba(245,158,11,0.05)',borderRadius:'8px',fontSize:'0.8rem',color:'var(--accent3)'}}>
              🏆 Nobel Prize 1921 · E=mc² · Photoelectric Effect · Special Relativity
            </div>
          </div>
          <div className="sm-legend-card">
            <HawkingChar/>
            <div className="sm-legend-name">Stephen Hawking</div>
            <div style={{fontSize:'0.75rem',color:'var(--text-dim)',marginTop:'0.25rem'}}>Theoretical Physics · UK</div>
            <div className="sm-legend-joke">"Life would be tragic if it weren't so funny." — Transmitted via speech synth, which is somehow funnier 🤖</div>
            <div style={{marginTop:'1rem',padding:'0.75rem',background:'rgba(0,212,255,0.05)',borderRadius:'8px',fontSize:'0.8rem',color:'var(--sm-accent)'}}>
              🌌 Black Hole Theory · A Brief History of Time · Hawking Radiation
            </div>
          </div>
          <div className="sm-legend-card">
            <NewtonChar/>
            <div className="sm-legend-name">Isaac Newton</div>
            <div style={{fontSize:'0.75rem',color:'var(--text-dim)',marginTop:'0.25rem'}}>Physics & Mathematics · UK</div>
            <div className="sm-legend-joke">"If I have seen further, it is by standing on the shoulders of giants." — Said after an apple hit his head 🍎</div>
            <div style={{marginTop:'1rem',padding:'0.75rem',background:'rgba(16,185,129,0.05)',borderRadius:'8px',fontSize:'0.8rem',color:'var(--green)'}}>
              🍎 Laws of Motion · Calculus · Universal Gravitation · Optics
            </div>
          </div>
        </div>

        <div className="sm-glass" style={{padding:'1.5rem',textAlign:'center',marginBottom:'3rem',borderColor:'rgba(245,158,11,0.2)'}}>
          <div style={{fontSize:'0.7rem',color:'var(--accent3)',fontWeight:700,letterSpacing:'0.1em',marginBottom:'0.5rem'}}>💡 FUN SCIENCE FACT</div>
          <div style={{fontSize:'1.05rem',fontStyle:'italic',color:'var(--text)',transition:'opacity 0.5s'}} key={fact}>
            {facts[fact]}
          </div>
        </div>

        <div style={{marginBottom:'3rem'}}>
          <h3 className="sm-section-title" style={{fontSize:'1.3rem',marginBottom:'0.5rem'}}>🎯 <span>Science Fun Zone</span></h3>
          <p className="sm-section-sub">Simple questions, big discoveries!</p>
          <div className="sm-grid-3">
            {[
              {q:"What do plants need to make food?",a:"Sunlight, water, and CO₂",icon:"🌱"},
              {q:"How many bones in the human body?",a:"206 bones (adults)",icon:"🦴"},
              {q:"What is the largest planet?",a:"Jupiter — bigger than all other planets combined!",icon:"🪐"},
              {q:"What makes blood red?",a:"Hemoglobin — an iron-containing protein",icon:"🔴"},
              {q:"How fast does sound travel?",a:"~343 m/s in air at 20°C",icon:"🔊"},
              {q:"What is DNA?",a:"Deoxyribonucleic Acid — your genetic blueprint!",icon:"🧬"},
            ].map((item,i) => <KidCard key={i} {...item}/>)}
          </div>
        </div>

        <h3 className="sm-section-title" style={{fontSize:'1.3rem',marginBottom:'0.5rem'}}>😂 <span>Medical Vibe Zone</span></h3>
        <p className="sm-section-sub">Because medicine should make you laugh too</p>
        <div className="sm-grid-2">
          {VIBE_DATA.slice(0,4).map((v,i) => (
            <div key={i} className="sm-vibe-card">
              <div className="sm-vibe-quote">"{v.quote}"</div>
              <div className="sm-vibe-tag">{v.tag}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

import { useState, useEffect } from 'react'

const MAXX_TIPS = [
  "Pediatric oncology: ALL is the most common childhood cancer 🧬",
  "NEB Tip: Photosynthesis = 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ ⚗️",
  "Medical flirt: 'Are you a defibrillator? You make my heart skip a beat.' 💓",
  "Research Tip: P-value < 0.05 doesn't mean your result is important!",
  "Sahil's Wisdom: Healthcare barriers ≠ destiny. Knowledge = power 🌟",
  "SUNY Brockport BSN 2026 — USANG pathway activated ✈️",
  "Fun: Why did the nurse bring a red pen? To draw blood! 🩸",
  "Duolingo 130 → Officially multilingual flex activated 🦉",
  "Zenodo DOI published! Open science FTW 🔬",
  "ORCID: 0009-0001-4486-755X — cite responsibly!",
]

export function Maxx() {
  const [tipIdx, setTipIdx] = useState(0)
  const [show, setShow] = useState(true)
  useEffect(() => {
    const id = setInterval(() => setTipIdx(i => (i+1)%MAXX_TIPS.length), 7000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="sm-maxx">
      {show && <div className="sm-maxx-bubble" key={tipIdx}>{MAXX_TIPS[tipIdx]}</div>}
      <div style={{display:'flex',alignItems:'center',gap:'0.5rem'}}>
        <span style={{fontSize:'0.65rem',color:'var(--text-dim)',cursor:'pointer'}} onClick={()=>setShow(s=>!s)}>{show?'hide':'show'}</span>
        <div className="sm-maxx-char" title="MAXX — Your Science Companion" onClick={()=>setTipIdx(i=>(i+1)%MAXX_TIPS.length)}>
          <svg width="60" height="60" viewBox="0 0 60 60">
            <circle cx="30" cy="22" r="15" fill="#1a1f2e" stroke="#00d4ff" strokeWidth="1.5"/>
            <ellipse cx="30" cy="10" rx="12" ry="6" fill="white" opacity="0.9"/>
            <path d="M18 14 Q15 8 18 5 Q22 3 25 8" fill="white" opacity="0.8"/>
            <path d="M42 14 Q45 8 42 5 Q38 3 35 8" fill="white" opacity="0.8"/>
            <circle cx="25" cy="22" r="2" fill="#00d4ff"/>
            <circle cx="35" cy="22" r="2" fill="#00d4ff"/>
            <path d="M25 29 Q30 33 35 29" stroke="#00d4ff" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            <rect x="21" y="19" width="8" height="6" rx="3" fill="none" stroke="#7c3aed" strokeWidth="1"/>
            <rect x="31" y="19" width="8" height="6" rx="3" fill="none" stroke="#7c3aed" strokeWidth="1"/>
            <line x1="29" y1="22" x2="31" y2="22" stroke="#7c3aed" strokeWidth="1"/>
            <rect x="18" y="37" width="24" height="18" rx="6" fill="#1a1f2e" stroke="#00d4ff" strokeWidth="1"/>
            <rect x="20" y="37" width="20" height="18" rx="4" fill="rgba(255,255,255,0.05)"/>
            <rect x="23" y="44" width="6" height="5" rx="2" fill="none" stroke="rgba(0,212,255,0.4)" strokeWidth="0.8"/>
          </svg>
        </div>
      </div>
    </div>
  )
}

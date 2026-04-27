import { useState, useEffect } from 'react'

export function AnimeSahil({ size = 220 }: { size?: number }) {
  return (
    <svg width={size} height={size*1.4} viewBox="0 0 200 280" style={{filter:'drop-shadow(0 0 30px rgba(0,212,255,0.3))'}}>
      <path d="M60 140 Q40 200 50 270 L150 270 Q160 200 140 140" fill="#0d1117" stroke="#7c3aed" strokeWidth="1"/>
      <rect x="55" y="120" width="90" height="130" rx="10" fill="#1a1f2e" stroke="#00d4ff" strokeWidth="1.5"/>
      <path d="M100 125 L70 145 L70 200" fill="white" opacity="0.06"/>
      <path d="M100 125 L130 145 L130 200" fill="white" opacity="0.06"/>
      <rect x="88" y="105" width="24" height="20" rx="6" fill="#c4956a"/>
      <ellipse cx="100" cy="80" rx="34" ry="38" fill="#c4956a"/>
      <ellipse cx="100" cy="48" rx="33" ry="18" fill="#1a0a00"/>
      <path d="M67 65 Q60 45 68 35 Q78 28 90 42" fill="#1a0a00"/>
      <path d="M133 65 Q140 45 132 35 Q122 28 110 42" fill="#1a0a00"/>
      <path d="M75 52 Q85 42 100 44 Q115 42 125 52" stroke="#2d1400" strokeWidth="2" fill="none"/>
      <ellipse cx="88" cy="78" rx="7" ry="8" fill="white"/>
      <ellipse cx="112" cy="78" rx="7" ry="8" fill="white"/>
      <circle cx="89" cy="79" r="5" fill="#1a0a00"/>
      <circle cx="113" cy="79" r="5" fill="#1a0a00"/>
      <circle cx="90" cy="77" r="2" fill="#00d4ff"/>
      <circle cx="114" cy="77" r="2" fill="#00d4ff"/>
      <circle cx="91" cy="76" r="1" fill="white"/>
      <circle cx="115" cy="76" r="1" fill="white"/>
      <path d="M81 68 Q88 64 95 67" stroke="#1a0a00" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M105 67 Q112 64 119 68" stroke="#1a0a00" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M99 85 Q97 90 100 92 Q103 90 101 85" fill="#b07a52"/>
      <path d="M88 100 Q100 110 112 100" stroke="#8b4513" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M90 102 Q100 110 110 102" fill="#ff9999" opacity="0.4"/>
      <path d="M80 135 Q70 160 80 175 Q95 185 100 175 Q105 185 120 175 Q130 160 120 135" stroke="#7c3aed" strokeWidth="2.5" fill="none"/>
      <circle cx="100" cy="175" r="7" fill="#7c3aed"/>
      <path d="M55 130 Q35 155 40 185" stroke="#1a1f2e" strokeWidth="18" strokeLinecap="round" fill="none"/>
      <path d="M145 130 Q165 155 160 185" stroke="#1a1f2e" strokeWidth="18" strokeLinecap="round" fill="none"/>
      <path d="M55 130 Q35 155 40 185" stroke="rgba(255,255,255,0.08)" strokeWidth="16" strokeLinecap="round" fill="none"/>
      <path d="M145 130 Q165 155 160 185" stroke="rgba(255,255,255,0.08)" strokeWidth="16" strokeLinecap="round" fill="none"/>
      <circle cx="40" cy="185" r="10" fill="#c4956a"/>
      <circle cx="160" cy="185" r="10" fill="#c4956a"/>
      <ellipse cx="100" cy="260" rx="60" ry="10" fill="#00d4ff" opacity="0.15"/>
      <text x="85" y="165" fontSize="8" fill="rgba(0,212,255,0.6)" fontFamily="Space Mono" fontWeight="bold">SKK</text>
    </svg>
  )
}

export function NurseChar() {
  const [waving, setWaving] = useState(true)
  useEffect(() => {
    const id = setInterval(() => setWaving(w => !w), 800)
    return () => clearInterval(id)
  }, [])
  return (
    <svg width="100" height="150" viewBox="0 0 100 150">
      <rect x="30" y="75" width="40" height="60" rx="8" fill="#1a3a5c"/>
      <rect x="30" y="75" width="40" height="8" rx="4" fill="white" opacity="0.1"/>
      <rect x="46" y="85" width="8" height="4" rx="1" fill="#ef4444"/>
      <rect x="48" y="83" width="4" height="8" rx="1" fill="#ef4444"/>
      <rect x="44" y="65" width="12" height="14" rx="5" fill="#f5c5a3"/>
      <ellipse cx="50" cy="48" rx="20" ry="22" fill="#f5c5a3"/>
      <ellipse cx="50" cy="30" rx="19" ry="10" fill="#6b2f00"/>
      <path d="M30 45 Q28 35 32 28" stroke="#6b2f00" strokeWidth="8" strokeLinecap="round" fill="none"/>
      <path d="M70 45 Q72 35 68 28" stroke="#6b2f00" strokeWidth="8" strokeLinecap="round" fill="none"/>
      <path d="M35 32 L65 32 L60 24 L40 24 Z" fill="white"/>
      <rect x="40" y="27" width="20" height="3" fill="#ef4444"/>
      <circle cx="44" cy="48" r="3" fill="#1a0a00"/>
      <circle cx="56" cy="48" r="3" fill="#1a0a00"/>
      <circle cx="45" cy="47" r="1" fill="white"/>
      <circle cx="57" cy="47" r="1" fill="white"/>
      <path d="M44 56 Q50 62 56 56" stroke="#c0706a" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d={waving ? "M70 85 Q90 60 85 45" : "M70 85 Q88 70 80 55"}
        stroke="#1a3a5c" strokeWidth="14" strokeLinecap="round" fill="none"/>
      <circle cx={waving ? 85 : 80} cy={waving ? 45 : 55} r="8" fill="#f5c5a3"/>
      <path d="M30 85 Q15 95 18 110" stroke="#1a3a5c" strokeWidth="12" strokeLinecap="round" fill="none"/>
      <rect x="33" y="130" width="12" height="18" rx="5" fill="#1a1f2e"/>
      <rect x="55" y="130" width="12" height="18" rx="5" fill="#1a1f2e"/>
    </svg>
  )
}

export function DoctorChar() {
  const [nod, setNod] = useState(false)
  useEffect(() => {
    const id = setInterval(() => setNod(n => !n), 1200)
    return () => clearInterval(id)
  }, [])
  return (
    <svg width="100" height="150" viewBox="0 0 100 150" style={{transform:nod?'rotate(3deg)':'rotate(-2deg)',transition:'transform 0.4s ease'}}>
      <rect x="28" y="72" width="44" height="65" rx="8" fill="#050810" opacity="0.85"/>
      <path d="M50 75 L36 90 L36 137" fill="white" opacity="0.07"/>
      <path d="M50 75 L64 90 L64 137" fill="white" opacity="0.07"/>
      <rect x="42" y="72" width="16" height="30" fill="#1a3a5c" opacity="0.5"/>
      <path d="M38 90 Q28 110 35 122 Q45 130 50 122 Q55 130 65 122 Q72 110 62 90" stroke="#7c3aed" strokeWidth="2" fill="none"/>
      <circle cx="50" cy="122" r="5" fill="#7c3aed"/>
      <rect x="44" y="62" width="12" height="14" rx="5" fill="#d4a574"/>
      <ellipse cx="50" cy="45" rx="21" ry="23" fill="#d4a574"/>
      <ellipse cx="50" cy="24" rx="20" ry="9" fill="#1a0a00"/>
      <path d="M29 38 Q28 28 32 22" stroke="#1a0a00" strokeWidth="6" strokeLinecap="round" fill="none"/>
      <path d="M71 38 Q72 28 68 22" stroke="#1a0a00" strokeWidth="6" strokeLinecap="round" fill="none"/>
      <circle cx="43" cy="45" r="3.5" fill="#1a0a00"/>
      <circle cx="57" cy="45" r="3.5" fill="#1a0a00"/>
      <circle cx="44" cy="44" r="1.2" fill="white"/>
      <circle cx="58" cy="44" r="1.2" fill="white"/>
      <rect x="38" y="42" width="10" height="7" rx="3" fill="none" stroke="#4a4a4a" strokeWidth="1"/>
      <rect x="52" y="42" width="10" height="7" rx="3" fill="none" stroke="#4a4a4a" strokeWidth="1"/>
      <line x1="48" y1="45" x2="52" y2="45" stroke="#4a4a4a" strokeWidth="1"/>
      <ellipse cx="50" cy="57" rx="10" ry="5" fill="#1a0a00" opacity="0.15"/>
      <path d="M43 55 Q50 60 57 55" stroke="#8b4513" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M28 85 Q12 100 15 118" stroke="#050810" strokeWidth="14" strokeLinecap="round" fill="none"/>
      <path d="M72 85 Q88 100 85 118" stroke="#050810" strokeWidth="14" strokeLinecap="round" fill="none"/>
      <path d="M28 85 Q12 100 15 118" stroke="rgba(255,255,255,0.05)" strokeWidth="12" strokeLinecap="round" fill="none"/>
      <path d="M72 85 Q88 100 85 118" stroke="rgba(255,255,255,0.05)" strokeWidth="12" strokeLinecap="round" fill="none"/>
      <circle cx="15" cy="118" r="8" fill="#d4a574"/>
      <rect x="75" y="110" width="18" height="22" rx="3" fill="#e8d5b0"/>
      <rect x="77" y="112" width="14" height="18" rx="2" fill="white" opacity="0.2"/>
      <rect x="32" y="132" width="13" height="18" rx="5" fill="#0d1117"/>
      <rect x="55" y="132" width="13" height="18" rx="5" fill="#0d1117"/>
    </svg>
  )
}

export function CompounderChar() {
  const [bounce, setBounce] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setBounce(b => (b+1)%4), 400)
    return () => clearInterval(id)
  }, [])
  const bobY = [0,-4,-2,-6][bounce]
  return (
    <svg width="90" height="140" viewBox="0 0 90 140" style={{transform:`translateY(${bobY}px)`,transition:'transform 0.2s'}}>
      <rect x="22" y="68" width="46" height="62" rx="8" fill="#2d4a1e"/>
      <rect x="30" y="65" width="30" height="5" rx="2" fill="#4a7a2e"/>
      <rect x="30" y="100" width="30" height="20" rx="4" fill="rgba(255,255,255,0.08)"/>
      <rect x="33" y="103" width="6" height="12" rx="3" fill="#ef4444" opacity="0.8"/>
      <rect x="42" y="103" width="6" height="12" rx="3" fill="#3b82f6" opacity="0.8"/>
      <rect x="51" y="103" width="6" height="12" rx="3" fill="#10b981" opacity="0.8"/>
      <rect x="39" y="58" width="12" height="13" rx="5" fill="#e8c89a"/>
      <ellipse cx="45" cy="40" rx="22" ry="24" fill="#e8c89a"/>
      <ellipse cx="45" cy="18" rx="21" ry="11" fill="#2d1b00"/>
      <path d="M24 34 Q20 22 26 15" stroke="#2d1b00" strokeWidth="9" strokeLinecap="round" fill="none"/>
      <path d="M66 34 Q70 22 64 15" stroke="#2d1b00" strokeWidth="9" strokeLinecap="round" fill="none"/>
      <path d="M35 16 Q38 8 42 12" stroke="#2d1b00" strokeWidth="3" fill="none"/>
      <path d="M48 14 Q52 6 56 11" stroke="#2d1b00" strokeWidth="3" fill="none"/>
      <circle cx="38" cy="40" r="4" fill="#1a0a00"/>
      <circle cx="52" cy="40" r="4" fill="#1a0a00"/>
      <circle cx="39" cy="39" r="1.5" fill="white"/>
      <circle cx="53" cy="39" r="1.5" fill="white"/>
      <path d="M39 50 Q42 56 51 49" stroke="#8b4513" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <circle cx="52" cy="48" r="1" fill="#8b4513"/>
      <path d="M68 78 Q80 70 78 55" stroke="#2d4a1e" strokeWidth="14" strokeLinecap="round" fill="none"/>
      <circle cx="22" cy="78" r="8" fill="#e8c89a"/>
      <ellipse cx="78" cy="50" rx="10" ry="8" fill="#d4c4a0"/>
      <ellipse cx="78" cy="50" rx="7" ry="5" fill="rgba(255,255,255,0.1)"/>
      <rect x="75" y="38" width="6" height="15" rx="3" fill="#b8a880"/>
      <rect x="27" y="125" width="13" height="15" rx="5" fill="#1a2a10"/>
      <rect x="50" y="125" width="13" height="15" rx="5" fill="#1a2a10"/>
    </svg>
  )
}

export function EinsteinChar() {
  return (
    <svg width="90" height="130" viewBox="0 0 90 130">
      <rect x="22" y="65" width="46" height="55" rx="8" fill="#1a1f2e"/>
      <rect x="30" y="65" width="30" height="55" rx="0" fill="rgba(255,255,255,0.04)"/>
      <ellipse cx="45" cy="30" rx="25" ry="15" fill="white" opacity="0.9"/>
      <path d="M20 38 Q14 22 20 12 Q28 5 34 18" fill="white" opacity="0.85"/>
      <path d="M70 38 Q76 22 70 12 Q62 5 56 18" fill="white" opacity="0.85"/>
      <path d="M25 25 Q22 12 28 8" stroke="white" strokeWidth="4" fill="none"/>
      <path d="M65 25 Q68 12 62 8" stroke="white" strokeWidth="4" fill="none"/>
      <ellipse cx="45" cy="42" rx="20" ry="22" fill="#d4a574"/>
      <ellipse cx="45" cy="54" rx="10" ry="4" fill="white" opacity="0.9"/>
      <circle cx="38" cy="40" r="4" fill="#1a0a00"/>
      <circle cx="52" cy="40" r="4" fill="#1a0a00"/>
      <circle cx="39" cy="39" r="1.5" fill="white"/>
      <circle cx="53" cy="39" r="1.5" fill="white"/>
      <path d="M40 57 Q45 65 50 57" stroke="#c0706a" strokeWidth="2" fill="none"/>
      <ellipse cx="45" cy="63" rx="5" ry="6" fill="#ef4444" opacity="0.8"/>
      <rect x="55" y="72" width="28" height="20" rx="3" fill="#1a3a1a"/>
      <text x="58" y="83" fontSize="6" fill="#00d4ff" fontFamily="Space Mono">E=mc²</text>
      <text x="58" y="90" fontSize="5" fill="rgba(0,212,255,0.5)" fontFamily="Space Mono">⚡🎉</text>
      <path d="M22 78 Q8 88 12 102" stroke="#1a1f2e" strokeWidth="13" strokeLinecap="round" fill="none"/>
      <path d="M68 78 Q80 68 78 72" stroke="#1a1f2e" strokeWidth="12" strokeLinecap="round" fill="none"/>
      <rect x="27" y="115" width="12" height="15" rx="5" fill="#0d1117"/>
      <rect x="51" y="115" width="12" height="15" rx="5" fill="#0d1117"/>
    </svg>
  )
}

export function HawkingChar() {
  const [angle, setAngle] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setAngle(a => a+15), 200)
    return () => clearInterval(id)
  }, [])
  return (
    <svg width="100" height="130" viewBox="0 0 100 130">
      <rect x="10" y="85" width="80" height="35" rx="5" fill="#1a1f2e" stroke="#00d4ff" strokeWidth="1"/>
      <circle cx="20" cy="120" r="10" fill="none" stroke="#00d4ff" strokeWidth="2"/>
      <circle cx="80" cy="120" r="10" fill="none" stroke="#00d4ff" strokeWidth="2"/>
      <circle cx="20" cy="120" r="3" fill="#00d4ff"/>
      <circle cx="80" cy="120" r="3" fill="#00d4ff"/>
      {[0,60,120,180,240,300].map(a => (
        <line key={a} x1="20" y1="120"
          x2={20+9*Math.cos((a+angle)*Math.PI/180)}
          y2={120+9*Math.sin((a+angle)*Math.PI/180)}
          stroke="#00d4ff" strokeWidth="0.8" opacity="0.6"/>
      ))}
      {[0,60,120,180,240,300].map(a => (
        <line key={a+'b'} x1="80" y1="120"
          x2={80+9*Math.cos((a+angle)*Math.PI/180)}
          y2={120+9*Math.sin((a+angle)*Math.PI/180)}
          stroke="#00d4ff" strokeWidth="0.8" opacity="0.6"/>
      ))}
      <rect x="28" y="60" width="44" height="30" rx="6" fill="#1a2a3a"/>
      <ellipse cx="50" cy="42" rx="18" ry="20" fill="#d4a574"/>
      <rect x="35" y="38" width="10" height="8" rx="3" fill="none" stroke="#4a4a4a" strokeWidth="1.5"/>
      <rect x="55" y="38" width="10" height="8" rx="3" fill="none" stroke="#4a4a4a" strokeWidth="1.5"/>
      <line x1="45" y1="42" x2="55" y2="42" stroke="#4a4a4a" strokeWidth="1"/>
      <circle cx="40" cy="42" r="3" fill="#1a0a00"/>
      <circle cx="60" cy="42" r="3" fill="#1a0a00"/>
      <path d="M68 50 Q85 40 82 30" stroke="#00d4ff" strokeWidth="1.5" strokeDasharray="3,2" fill="none"/>
      <text x="75" y="26" fontSize="8" fill="#00d4ff" fontFamily="Space Mono">01</text>
      <circle cx="15" cy="50" r="6" fill="none" stroke="#7c3aed" strokeWidth="1" strokeDasharray="2,2"/>
      <circle cx="12" cy="50" r="2" fill="#7c3aed"/>
      <text x="5" y="38" fontSize="7" fill="rgba(124,58,237,0.8)" fontFamily="Space Mono">∞</text>
    </svg>
  )
}

export function NewtonChar() {
  const [appleY, setAppleY] = useState(0)
  useEffect(() => {
    let t = 0
    const id = setInterval(() => {
      t = (t+0.08) % Math.PI
      setAppleY(Math.sin(t)*30)
    }, 50)
    return () => clearInterval(id)
  }, [])
  return (
    <svg width="90" height="150" viewBox="0 0 90 150">
      <rect x="70" y="60" width="6" height="60" fill="#4a2800"/>
      <ellipse cx="73" cy="52" rx="18" ry="20" fill="#1a4a10"/>
      <circle cx="73" cy={35+appleY} r="6" fill="#ef4444"/>
      <rect x="73" y={30+appleY} width="2" height="5" fill="#4a2800"/>
      <rect x="20" y="70" width="44" height="65" rx="8" fill="#1a2a1a"/>
      <rect x="28" y="70" width="28" height="65" rx="4" fill="rgba(255,255,255,0.04)"/>
      <rect x="36" y="60" width="12" height="14" rx="5" fill="#d4b090"/>
      <ellipse cx="42" cy="42" rx="21" ry="24" fill="#d4b090"/>
      <path d="M21 44 Q16 28 22 16 Q30 8 40 18 Q42 20 42 18" fill="#2d1b00"/>
      <path d="M63 44 Q68 32 64 20 Q58 12 50 18" fill="#2d1b00"/>
      <ellipse cx="42" cy="18" rx="20" ry="8" fill="#2d1b00"/>
      <circle cx="36" cy="42" r="3.5" fill="#1a0a00"/>
      <circle cx="50" cy="42" r="3.5" fill="#1a0a00"/>
      <circle cx="37" cy="41" r="1.3" fill="white"/>
      <circle cx="51" cy="41" r="1.3" fill="white"/>
      <path d="M33 52 Q42 60 51 52" stroke="#8b4513" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <rect x="3" y="100" width="20" height="26" rx="3" fill="#8b6914"/>
      <rect x="5" y="102" width="16" height="22" rx="2" fill="rgba(255,255,255,0.08)"/>
      <text x="7" y="114" fontSize="5" fill="rgba(255,255,255,0.5)" fontFamily="Space Mono">∫F=</text>
      <text x="7" y="121" fontSize="5" fill="rgba(255,255,255,0.5)" fontFamily="Space Mono">ma</text>
      <path d="M20 84 Q5 98 6 108" stroke="#1a2a1a" strokeWidth="13" strokeLinecap="round" fill="none"/>
      <path d="M64 84 Q72 75 68 65" stroke="#1a2a1a" strokeWidth="12" strokeLinecap="round" fill="none"/>
      <rect x="24" y="130" width="13" height="20" rx="5" fill="#0d1117"/>
      <rect x="47" y="130" width="13" height="20" rx="5" fill="#0d1117"/>
    </svg>
  )
}

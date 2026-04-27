import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { KNOWLEDGE_DATA, VIBE_DATA } from '@/lib/data'

export const Route = createFileRoute('/student')({
  component: StudentWing,
})

function StudentWing() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')
  const cats = ['All','Pediatric Oncology','NEB Biology','NEB Chemistry','NEB Physics','Medical Facts']
  const filtered = KNOWLEDGE_DATA.filter(d =>
    (cat==='All'||d.cat===cat) &&
    (d.q.toLowerCase().includes(search.toLowerCase())||d.a.toLowerCase().includes(search.toLowerCase()))
  )
  const [expanded, setExpanded] = useState<number|null>(null)

  return (
    <div className="sm-page">
      <div className="sm-section">
        <div style={{textAlign:'center',marginBottom:'2.5rem'}}>
          <span className="sm-badge sm-badge-purple" style={{marginBottom:'1rem'}}>📚 Student Wing</span>
          <h2 className="sm-section-title">Knowledge <span>Vault</span></h2>
          <p className="sm-section-sub">Scalable academic database. NEB · Medical · Research.</p>
        </div>

        <div className="sm-glass" style={{padding:'2rem',marginBottom:'2rem'}}>
          <h3 style={{fontSize:'1.1rem',fontWeight:800,marginBottom:'1rem'}}>🇳🇵 NEB Nepal — Quick Reference</h3>
          <table>
            <thead>
              <tr>
                <th>Subject</th><th>Key Formula / Concept</th><th>Grade</th><th>Difficulty</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Physics','F = ma (Newton 2nd Law)','11-12','⭐⭐'],
                ['Chemistry','2H₂ + O₂ → 2H₂O','11','⭐'],
                ['Biology','Photosynthesis: CO₂ + H₂O → glucose + O₂','11-12','⭐⭐'],
                ['Maths','Quadratic: x = (−b ± √(b²−4ac)) / 2a','11','⭐⭐⭐'],
                ['Biology','DNA double helix: A-T, G-C base pairs','12','⭐⭐'],
                ['Chemistry','Avogadro: 6.022 × 10²³ mol⁻¹','12','⭐⭐'],
                ["Physics","E = hf (Planck's equation)",'12','⭐⭐⭐'],
              ].map((r,i) => (
                <tr key={i}>
                  {r.map((c,j) => <td key={j}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{display:'flex',gap:'1rem',marginBottom:'1.5rem',flexWrap:'wrap',alignItems:'center'}}>
          <input className="sm-search-input" style={{flex:1,minWidth:'200px'}} placeholder="🔍 Search facts, formulas, diseases..." value={search} onChange={e=>setSearch(e.target.value)}/>
        </div>
        <div style={{display:'flex',gap:'0.5rem',flexWrap:'wrap',marginBottom:'1.5rem'}}>
          {cats.map(c => (
            <button key={c} className={`sm-difficulty-btn ${cat===c?'active':''}`} onClick={()=>setCat(c)}>{c}</button>
          ))}
        </div>

        <div>
          {filtered.length===0 && <div style={{color:'var(--text-dim)',padding:'2rem',textAlign:'center'}}>No results found. Try a different search.</div>}
          {filtered.map((item,i) => (
            <div key={i} className="sm-vault-item" onClick={()=>setExpanded(expanded===i?null:i)}
              style={{borderColor:expanded===i?'var(--sm-accent)':'var(--border)'}}>
              <div className="sm-vault-item-cat">{item.cat} · {'⭐'.repeat(item.diff)}</div>
              <div style={{fontWeight:700,marginBottom:'0.25rem'}}>{item.q}</div>
              {expanded===i && (
                <div style={{marginTop:'0.75rem',padding:'0.75rem',background:'rgba(0,212,255,0.05)',borderRadius:'8px',color:'var(--green)',fontSize:'0.85rem',fontWeight:600}}>
                  ✅ {item.a}
                </div>
              )}
              {expanded!==i && <div style={{color:'var(--sm-accent)',fontSize:'0.75rem'}}>Click for answer →</div>}
            </div>
          ))}
        </div>

        <div className="sm-divider"/>

        <h3 className="sm-section-title" style={{fontSize:'1.3rem',marginBottom:'0.5rem'}}>💊 <span>Medical Vibe Collection</span></h3>
        <p className="sm-section-sub">For when textbooks get too serious</p>
        <div className="sm-grid-2">
          {VIBE_DATA.map((v,i) => (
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

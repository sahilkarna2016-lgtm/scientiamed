import { createFileRoute } from '@tanstack/react-router'
import { AnimeSahil, NurseChar, DoctorChar, CompounderChar } from '@/components/Characters'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="sm-page">
      <div className="sm-hero">
        <div className="sm-fade-in">
          <span className="sm-badge sm-badge-blue" style={{marginBottom:'1rem'}}>🏥 ScientiaMed Platform v∞.0</span>
        </div>
        <div className="sm-anime-hero sm-fade-in sm-delay-1">
          <AnimeSahil size={200}/>
        </div>
        <div className="sm-fade-in sm-delay-2">
          <h1 className="sm-hero-title">Sahil Kumar<br/><span>Karna</span></h1>
        </div>
        <div className="sm-fade-in sm-delay-3">
          <p className="sm-hero-sub">SUNY Brockport BSN 2026 · Pediatric Oncology Researcher · Prasadi Academy '24 · Bridging Healthcare Gaps in Nepal through Open Knowledge</p>
        </div>
        <div className="sm-fade-in sm-delay-4" style={{display:'flex',gap:'0.75rem',flexWrap:'wrap',justifyContent:'center'}}>
          <span className="sm-badge sm-badge-blue">BSN 2026</span>
          <span className="sm-badge sm-badge-purple">ORCID Verified</span>
          <span className="sm-badge sm-badge-gold">Zenodo Published</span>
          <span className="sm-badge sm-badge-green">Duolingo 130</span>
        </div>
        <div className="sm-staff-row sm-fade-in sm-delay-4">
          <div className="sm-char-wrap"><NurseChar/><span>Ward Nurse</span></div>
          <div className="sm-char-wrap"><DoctorChar/><span>Dr. Karna</span></div>
          <div className="sm-char-wrap"><CompounderChar/><span>Compounder</span></div>
        </div>
      </div>

      <div className="sm-section">
        <div className="sm-grid-4" style={{marginBottom:'3rem'}}>
          {[
            {num:'3.5',label:'GPA Prasadi',icon:'🎓'},
            {num:'3.6',label:'SLC Score',icon:'📚'},
            {num:'130',label:'Duolingo Score',icon:'🦉'},
            {num:'1',label:'Research Published',icon:'🔬'},
          ].map(s=>(
            <div key={s.label} className="sm-glass" style={{padding:'1.5rem',textAlign:'center'}}>
              <div style={{fontSize:'2rem',marginBottom:'0.5rem'}}>{s.icon}</div>
              <div className="sm-stat-num">{s.num}</div>
              <div className="sm-stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="sm-grid-2">
          <div className="sm-glass" style={{padding:'2rem'}}>
            <h3 className="sm-section-title" style={{fontSize:'1.3rem',marginBottom:'1rem'}}>🎯 <span>Mission</span></h3>
            <p style={{fontSize:'0.9rem',color:'var(--text-dim)',lineHeight:1.7}}>
              To democratize medical knowledge, break healthcare barriers in Nepal, and advance pediatric oncology research — making science accessible for every student from Kathmandu to New York.
            </p>
            <div style={{marginTop:'1.5rem',display:'flex',gap:'0.5rem',flexWrap:'wrap'}}>
              {['Pediatric Oncology','Nepal Healthcare','Open Science','NEB Curriculum','Gen-Z Education'].map(t=>(
                <span key={t} className="sm-tag">{t}</span>
              ))}
            </div>
          </div>
          <div className="sm-glass" style={{padding:'2rem'}}>
            <h3 className="sm-section-title" style={{fontSize:'1.3rem',marginBottom:'1rem'}}>📍 <span>Journey</span></h3>
            <div className="sm-timeline">
              <div className="sm-timeline-item">
                <div className="sm-timeline-year">2024</div>
                <div className="sm-timeline-text"><span className="sm-timeline-bold">Prasadi Academy</span> — Class 12, GPA 3.5</div>
              </div>
              <div className="sm-timeline-item">
                <div className="sm-timeline-year">2024</div>
                <div className="sm-timeline-text"><span className="sm-timeline-bold">Zenodo Research</span> — Published DOI: 10.5281/zenodo.19796319</div>
              </div>
              <div className="sm-timeline-item">
                <div className="sm-timeline-year">2024</div>
                <div className="sm-timeline-text"><span className="sm-timeline-bold">Duolingo</span> — Score 130 (English Proficiency)</div>
              </div>
              <div className="sm-timeline-item">
                <div className="sm-timeline-year">2026</div>
                <div className="sm-timeline-text"><span className="sm-timeline-bold">SUNY Brockport</span> — BSN (Accepted ✅)</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sm-section" style={{paddingTop:0}}>
        <div className="sm-glass" style={{padding:'2rem',textAlign:'center',background:'linear-gradient(135deg,rgba(0,212,255,0.03),rgba(124,58,237,0.03))'}}>
          <div style={{fontSize:'0.75rem',color:'var(--text-dim)',marginBottom:'0.5rem',letterSpacing:'0.05em',textTransform:'uppercase',fontWeight:700}}>Published Research</div>
          <div style={{fontSize:'1.1rem',fontWeight:700,marginBottom:'0.75rem'}}>Pediatric Oncology & Healthcare Barriers in Nepal</div>
          <div className="sm-doi-badge">DOI: 10.5281/zenodo.19796319</div>
          <div style={{marginTop:'0.75rem'}}>
            <span className="sm-doi-badge" style={{background:'rgba(124,58,237,0.1)',borderColor:'rgba(124,58,237,0.3)',color:'#a78bfa'}}>ORCID: 0009-0001-4486-755X</span>
          </div>
        </div>
      </div>
    </div>
  )
}

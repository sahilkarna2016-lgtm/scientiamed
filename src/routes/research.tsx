import { createFileRoute } from '@tanstack/react-router'
import { AnimeSahil } from '@/components/Characters'

export const Route = createFileRoute('/research')({
  component: ResearchLab,
})

function ResearchLab() {
  return (
    <div className="sm-page">
      <div className="sm-section">
        <div style={{textAlign:'center',marginBottom:'2.5rem'}}>
          <span className="sm-badge sm-badge-green" style={{marginBottom:'1rem'}}>🔬 Research Lab</span>
          <h2 className="sm-section-title">Academic <span>Portfolio</span></h2>
          <p className="sm-section-sub">Visa-ready · ORCID Verified · Peer-Reviewed Research</p>
        </div>

        <div className="sm-glass" style={{padding:'2rem',marginBottom:'2rem'}}>
          <div className="sm-profile-card">
            <div className="sm-profile-avatar">
              <AnimeSahil size={80}/>
            </div>
            <div className="sm-profile-info">
              <div className="sm-profile-name">Sahil Kumar Karna</div>
              <div className="sm-profile-role">Nursing Student · Researcher · Science Communicator</div>
              <div style={{display:'flex',gap:'0.5rem',flexWrap:'wrap',marginBottom:'1rem'}}>
                <span className="sm-badge sm-badge-blue">SUNY Brockport BSN 2026</span>
                <span className="sm-badge sm-badge-purple">ORCID: 0009-0001-4486-755X</span>
                <span className="sm-badge sm-badge-green">Zenodo Published</span>
              </div>
              <p style={{fontSize:'0.875rem',color:'var(--text-dim)',lineHeight:1.6}}>
                Aspiring BSN graduate accepted at SUNY Brockport for 2026. Completed Class 12 at Prasadi Academy with 3.5 GPA. Passionate about pediatric oncology, healthcare equity in Nepal, and Gen-Z science communication. Targeting USANG nursing pathway.
              </p>
            </div>
          </div>
        </div>

        <div className="sm-grid-2" style={{marginBottom:'2rem'}}>
          <div className="sm-glass" style={{padding:'2rem'}}>
            <h3 style={{fontSize:'1.1rem',fontWeight:800,marginBottom:'1.5rem'}}>📄 Published Research</h3>
            <div style={{padding:'1.25rem',background:'rgba(16,185,129,0.05)',borderRadius:'12px',border:'1px solid rgba(16,185,129,0.15)'}}>
              <div style={{fontSize:'0.7rem',color:'var(--green)',fontWeight:700,letterSpacing:'0.1em',marginBottom:'0.5rem'}}>ZENODO · 2024</div>
              <div style={{fontWeight:700,marginBottom:'0.5rem',fontSize:'0.95rem'}}>Pediatric Oncology & Healthcare Barriers in Nepal</div>
              <div style={{fontSize:'0.8rem',color:'var(--text-dim)',marginBottom:'1rem'}}>Analysis of cancer diagnosis gaps, treatment access disparities, and systemic barriers facing pediatric oncology patients in Nepal's healthcare infrastructure.</div>
              <div className="sm-doi-badge">DOI: 10.5281/zenodo.19796319</div>
              <div style={{marginTop:'0.75rem'}}>
                <span className="sm-doi-badge" style={{background:'rgba(124,58,237,0.1)',borderColor:'rgba(124,58,237,0.3)',color:'#a78bfa'}}>ORCID: 0009-0001-4486-755X</span>
              </div>
            </div>
          </div>

          <div className="sm-glass" style={{padding:'2rem'}}>
            <h3 style={{fontSize:'1.1rem',fontWeight:800,marginBottom:'1.5rem'}}>🎓 Academic Record</h3>
            <div className="sm-timeline">
              <div className="sm-timeline-item">
                <div className="sm-timeline-year">2026 (Accepted)</div>
                <div className="sm-timeline-text"><span className="sm-timeline-bold">SUNY Brockport</span><br/>Bachelor of Science in Nursing (BSN)</div>
              </div>
              <div className="sm-timeline-item">
                <div className="sm-timeline-year">2024</div>
                <div className="sm-timeline-text"><span className="sm-timeline-bold">Prasadi Academy</span><br/>Class 12 · GPA: 3.5 / 4.0</div>
              </div>
              <div className="sm-timeline-item">
                <div className="sm-timeline-year">SLC</div>
                <div className="sm-timeline-text"><span className="sm-timeline-bold">SLC Board Examination</span><br/>Score: 3.6 GPA</div>
              </div>
              <div className="sm-timeline-item">
                <div className="sm-timeline-year">2024</div>
                <div className="sm-timeline-text"><span className="sm-timeline-bold">Duolingo English Test</span><br/>Score: 130 (Overall)</div>
              </div>
            </div>
          </div>
        </div>

        <div className="sm-glass" style={{padding:'2rem',marginBottom:'2rem'}}>
          <h3 style={{fontSize:'1.1rem',fontWeight:800,marginBottom:'1.5rem'}}>🧬 Research Focus Areas</h3>
          <div className="sm-grid-3">
            {[
              {icon:'🧒',title:'Pediatric Oncology',body:"Childhood cancers: ALL, neuroblastoma, Wilms' tumor, Ewing's sarcoma. Treatment protocols and survival rates in low-resource settings."},
              {icon:'🏥',title:'Nepal Healthcare Barriers',body:"Systemic analysis of diagnostic delays, geographic access limitations, and financial barriers in Nepal's pediatric healthcare system."},
              {icon:'📡',title:'Open Science & Education',body:'Democratizing medical knowledge via free platforms. Targeting NEB students, nurses, and healthcare workers across Nepal.'},
            ].map((f,i) => (
              <div key={i} className="sm-card">
                <div style={{fontSize:'2rem',marginBottom:'0.75rem'}}>{f.icon}</div>
                <div className="sm-card-title">{f.title}</div>
                <div className="sm-card-body">{f.body}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="sm-glass" style={{padding:'2rem',background:'linear-gradient(135deg,rgba(0,212,255,0.03),rgba(124,58,237,0.05))'}}>
          <h3 style={{fontSize:'1.1rem',fontWeight:800,marginBottom:'1.5rem',textAlign:'center'}}>📊 ScientiaMed Platform</h3>
          <div className="sm-grid-4">
            {[
              {n:'∞',l:'Knowledge Capacity'},
              {n:'Free',l:'Forever & Always'},
              {n:'Gen-Z',l:'Target Audience'},
              {n:'Nepal+',l:'Primary Impact'},
            ].map((s,i) => (
              <div key={i} className="sm-stat">
                <div className="sm-stat-num" style={{fontSize:'2rem'}}>{s.n}</div>
                <div className="sm-stat-label">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { QUIZ_DATA } from '@/lib/data'

export const Route = createFileRoute('/quiz')({
  component: QuizMatrix,
})

function QuizMatrix() {
  const [diff, setDiff] = useState('All')
  const [mode, setMode] = useState('All')
  const [qi, setQi] = useState(0)
  const [selected, setSelected] = useState<number|null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const diffs = ['All','Kid','Student','Scholar']
  const modes = ['All','Serious','Comedy']

  const pool = QUIZ_DATA.filter(q =>
    (diff==='All'||q.diff===diff)&&(mode==='All'||q.mode===mode)
  )

  const q = pool[qi]

  const handleSelect = (i: number) => {
    if (selected !== null || !q) return
    setSelected(i)
    if (i === q.ans) setScore(s => s+1)
    setTimeout(() => {
      if (qi+1 >= pool.length) setDone(true)
      else { setQi(qi+1); setSelected(null) }
    }, 1200)
  }

  const restart = () => { setQi(0); setSelected(null); setScore(0); setDone(false) }

  if (pool.length === 0) return (
    <div className="sm-page">
      <div className="sm-section" style={{textAlign:'center',paddingTop:'6rem'}}>
        <div style={{fontSize:'3rem',marginBottom:'1rem'}}>🤔</div>
        <p style={{color:'var(--text-dim)'}}>No questions match your filters. Try broadening the selection.</p>
      </div>
    </div>
  )

  return (
    <div className="sm-page">
      <div className="sm-section" style={{maxWidth:700}}>
        <div style={{textAlign:'center',marginBottom:'2.5rem'}}>
          <span className="sm-badge sm-badge-green" style={{marginBottom:'1rem'}}>🧠 Quiz Matrix</span>
          <h2 className="sm-section-title">Dynamic <span>Quiz Engine</span></h2>
          <p className="sm-section-sub">From Kid to Research Scholar · Serious to Comedy Mode</p>
        </div>

        <div className="sm-glass" style={{padding:'1.5rem',marginBottom:'2rem'}}>
          <div style={{marginBottom:'1rem'}}>
            <div style={{fontSize:'0.7rem',color:'var(--text-dim)',fontWeight:700,letterSpacing:'0.1em',marginBottom:'0.75rem'}}>DIFFICULTY</div>
            <div style={{display:'flex',gap:'0.5rem',flexWrap:'wrap'}}>
              {diffs.map(d => (
                <button key={d} className={`sm-difficulty-btn ${diff===d?'active':''}`} onClick={()=>{setDiff(d);restart()}}>{d==='All'?'All Levels':d}</button>
              ))}
            </div>
          </div>
          <div>
            <div style={{fontSize:'0.7rem',color:'var(--text-dim)',fontWeight:700,letterSpacing:'0.1em',marginBottom:'0.75rem'}}>MODE</div>
            <div style={{display:'flex',gap:'0.5rem',flexWrap:'wrap'}}>
              {modes.map(m => (
                <button key={m} className={`sm-mode-btn ${mode===m?'active':''}`} onClick={()=>{setMode(m);restart()}}>
                  {m==='Serious'?'🔬 Serious Academic':m==='Comedy'?'😂 Witty Comedy':'🎯 All Modes'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {done ? (
          <div className="sm-glass" style={{padding:'3rem',textAlign:'center'}}>
            <div style={{fontSize:'3rem',marginBottom:'1rem'}}>🎉</div>
            <div className="sm-score-ring" style={{margin:'0 auto 1.5rem'}}>
              {score}/{pool.length}
            </div>
            <div style={{fontSize:'1.2rem',fontWeight:700,marginBottom:'0.5rem'}}>
              {score===pool.length?'Perfect Score! 🏆':score>=pool.length*0.7?'Great Job! 🌟':'Keep Studying! 💪'}
            </div>
            <div style={{color:'var(--text-dim)',fontSize:'0.9rem',marginBottom:'2rem'}}>
              {score===pool.length?"MAXX says: 'You're ready for SUNY Brockport!'":
                `MAXX says: 'Review the ${pool.length-score} missed questions!'`}
            </div>
            <button className="sm-btn sm-btn-primary" onClick={restart}>Try Again 🔄</button>
          </div>
        ) : q ? (
          <div className="sm-glass" style={{padding:'2rem'}}>
            <div className="sm-progress">
              <div className="sm-progress-fill" style={{width:`${(qi/pool.length)*100}%`}}/>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:'0.75rem',color:'var(--text-dim)',marginBottom:'1.5rem'}}>
              <span>Question {qi+1} of {pool.length}</span>
              <span>Score: {score}</span>
            </div>
            <div style={{display:'flex',gap:'0.5rem',marginBottom:'1rem',flexWrap:'wrap'}}>
              <span className="sm-badge sm-badge-purple">{q.diff}</span>
              <span className="sm-badge sm-badge-gold">{q.mode}</span>
              <span className="sm-badge sm-badge-blue">{q.cat}</span>
            </div>
            <div style={{fontSize:'1.15rem',fontWeight:700,marginBottom:'1.5rem',lineHeight:1.4}}>{q.q}</div>
            <div style={{display:'flex',flexDirection:'column',gap:'0.75rem'}}>
              {q.opts.map((opt,i) => (
                <button key={i}
                  className={`sm-quiz-option ${selected===null?'':i===q.ans?'correct':selected===i?'wrong':''}`}
                  onClick={()=>handleSelect(i)}>
                  <span style={{marginRight:'0.75rem',opacity:0.5,fontFamily:'Space Mono',fontSize:'0.75rem'}}>{String.fromCharCode(65+i)}.</span>
                  {opt}
                </button>
              ))}
            </div>
            {selected !== null && (
              <div style={{marginTop:'1rem',padding:'0.75rem',borderRadius:'8px',
                background:selected===q.ans?'rgba(16,185,129,0.1)':'rgba(239,68,68,0.1)',
                color:selected===q.ans?'var(--green)':'var(--red)',fontSize:'0.85rem'}}>
                {selected===q.ans?'✅ Correct! MAXX is proud.':'❌ Incorrect. The answer is: '+q.opts[q.ans]}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  )
}

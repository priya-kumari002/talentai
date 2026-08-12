
import React, { useMemo, useState } from 'react'
import { aiQuestionBank, demoUsers, loadDB, resetDB, saveDB, scoreAnswer } from './store'

const routeFromHash = () => window.location.hash.replace(/^#\/?/, '') || 'landing'
const go = (path) => { window.location.hash = `#/${path}` }

function Logo({ light = false }) {
  return (
    <button className={`logo ${light ? 'logo-light' : ''}`} onClick={() => go('landing')}>
      <span className="logo-mark">TB</span>
      <span><b>TalentBridge</b><small>AI</small></span>
    </button>
  )
}

function Badge({ children, tone = 'green' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

function Modal({ title, onClose, children }) {
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <div className="modal-card" onMouseDown={e => e.stopPropagation()}>
      <div className="modal-head"><h3>{title}</h3><button onClick={onClose}>×</button></div>
      {children}
    </div>
  </div>
}

function Stat({ label, value, meta, icon }) {
  return <div className="stat-card">
    <div className="stat-icon">{icon}</div>
    <div><small>{label}</small><strong>{value}</strong><span>{meta}</span></div>
  </div>
}

function Progress({ label, value }) {
  return <div className="progress-block">
    <div><span>{label}</span><b>{value}%</b></div>
    <div className="progress-track"><i style={{ width: `${value}%` }} /></div>
  </div>
}

function Login({ onLogin }) {
  const [role, setRole] = useState('CANDIDATE')
  const selected = role === 'ADMIN' ? demoUsers.admin : role === 'EMPLOYER' ? demoUsers.employer : demoUsers.candidate
  const [email, setEmail] = useState(selected.email)
  const [password, setPassword] = useState(selected.password)
  const [error, setError] = useState('')

  const choose = r => {
    setRole(r)
    const u = r === 'ADMIN' ? demoUsers.admin : r === 'EMPLOYER' ? demoUsers.employer : demoUsers.candidate
    setEmail(u.email); setPassword(u.password); setError('')
  }

  const submit = e => {
    e.preventDefault()
    const u = role === 'ADMIN' ? demoUsers.admin : role === 'EMPLOYER' ? demoUsers.employer : demoUsers.candidate
    if (email === u.email && password === u.password) {
      onLogin(u)
      go(role === 'ADMIN' ? 'admin' : role === 'EMPLOYER' ? 'employer' : 'candidate')
    } else {
      setError('Invalid demo credentials.')
    }
  }

  return <div className="auth-page">
    <div className="auth-visual">
      <Logo light />
      <div className="auth-visual-copy">
        <Badge tone="dark">AI EMPLOYABILITY PLATFORM</Badge>
        <h1>One platform.<br/><em>Three powerful portals.</em></h1>
        <p>Candidates grow. Employers discover better talent. Admin controls the entire platform.</p>
      </div>
      <div className="auth-orb orb-one"/><div className="auth-orb orb-two"/>
    </div>
    <div className="auth-panel">
      <div className="auth-box">
        <button className="back-link" onClick={() => go('landing')}>← Back to website</button>
        <h2>Welcome back</h2>
        <p>Choose a portal and use the pre-filled demo credentials.</p>
        <div className="role-tabs">
          {['CANDIDATE','EMPLOYER','ADMIN'].map(r =>
            <button key={r} className={role === r ? 'active' : ''} onClick={() => choose(r)}>
              {r === 'CANDIDATE' ? 'Candidate' : r === 'EMPLOYER' ? 'Employer' : 'Admin'}
            </button>
          )}
        </div>
        <form onSubmit={submit} className="form-stack">
          <label>Email<input value={email} onChange={e => setEmail(e.target.value)} /></label>
          <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} /></label>
          {error && <div className="form-error">{error}</div>}
          <button className="primary-btn" type="submit">Login to {role.toLowerCase()} portal <span>→</span></button>
        </form>
        <div className="demo-note"><b>Demo credentials are already filled.</b><span>Change them only if you want to test validation.</span></div>
      </div>
    </div>
  </div>
}

function Landing() {
  const features = [
    ['AI Resume Builder', 'Create ATS-ready resumes and improve every section with guided AI suggestions.', 'resume', '01', '✦'],
    ['ATS & Resume Score', 'Understand keyword match, skills fit, formatting quality and improvement priorities.', 'resume-score', '02', '◎'],
    ['Career DNA', 'Discover roles aligned to your skills, strengths, interests and employability profile.', 'skill-gap', '03', '◈'],
    ['Skill Gap Analysis', 'Compare your current profile with your target role and generate a practical roadmap.', 'skill-gap', '04', '↗'],
    ['AI + Human Interview', 'Practice with AI or attend scheduled live human interviews with recruiters and interviewers.', 'interview', '05', '◉'],
    ['Intelligent Job Matching', 'Discover opportunities based on your complete employability profile—not keywords alone.', 'jobs', '06', '⌁']
  ]

  const quickLogin = () => go('login')

  return <div className="candidate-public-site">
    <header className="candidate-public-header">
      <Logo />
      <nav className="candidate-nav">
        <a href="#features">Career Tools <span>⌄</span></a>
        <a href="#resume-tools">Resume Tools <span>⌄</span></a>
        <a href="#interviews">Interview Prep</a>
        <a href="#jobs-section">Jobs</a>
        <a href="#employers">For Employers</a>
      </nav>
      <div className="candidate-header-actions">
        <button className="candidate-employer-login" onClick={quickLogin}>Employer Login</button>
        <button className="candidate-login-button" onClick={quickLogin}>Candidate Login <span>→</span></button>
      </div>
    </header>

    <section className="candidate-hero">
      <div className="candidate-hero-grid" />
      <div className="candidate-glow candidate-glow-green" />
      <div className="candidate-glow candidate-glow-blue" />
      <div className="candidate-glow candidate-glow-orange" />
      <div className="candidate-deco candidate-deco-a">✦</div>
      <div className="candidate-deco candidate-deco-b">◈</div>
      <div className="candidate-deco candidate-deco-c">+</div>

      <div className="candidate-hero-inner">
        <div className="candidate-hero-copy">
          <div className="candidate-kicker"><i /> INDIA&apos;S AI-POWERED EMPLOYABILITY PLATFORM <b>AI</b></div>
          <h1>Become job-ready.<br/><em>Get discovered.</em></h1>
          <p>Build your digital employability profile, improve your resume, identify skill gaps, practice interviews and discover better opportunities—all in one AI-powered career platform.</p>

          <div className="candidate-action-bar">
            <div className="candidate-action-field"><span className="candidate-action-icon">✦</span><div><small>I want to improve</small><strong>My career profile</strong></div><span>⌄</span></div>
            <div className="candidate-action-field"><span className="candidate-action-icon orange">◎</span><div><small>Target role</small><strong>Choose your role</strong></div><span>⌄</span></div>
            <div className="candidate-action-field"><span className="candidate-action-icon blue">◈</span><div><small>Experience</small><strong>0–3 years</strong></div><span>⌄</span></div>
            <button className="candidate-start-ai" onClick={quickLogin}>Start with AI <span>↗</span></button>
          </div>

          <div className="candidate-free-links"><span>Start free with:</span><button onClick={quickLogin}>Resume Builder</button><button onClick={quickLogin}>Skill Gap</button><button onClick={quickLogin}>Mock Interview</button><button onClick={quickLogin}>Smart Jobs</button></div>

          <div className="candidate-proof-row">
            <div><b>360°</b><span>Employability profile</span></div><i/><div><b>AI</b><span>Personalized guidance</span></div><i/><div><b>Free</b><span>Candidate improvement tools</span></div>
          </div>
        </div>

        <div className="candidate-hero-visual">
          <div className="candidate-orbit candidate-orbit-one"/><div className="candidate-orbit candidate-orbit-two"/><div className="candidate-orbit candidate-orbit-three"/>

          <div className="candidate-main-photo">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=88" alt="Job-ready candidate" />
            <div className="candidate-photo-gradient" />
            <div className="candidate-photo-top"><span>AI TALENT PROFILE</span><b>● ACTIVE</b></div>
            <div className="candidate-photo-info"><small>RECOMMENDED ROLE</small><strong>Product Analyst</strong><span>92% profile match</span></div>
            <div className="candidate-ai-score"><small>AI Score</small><strong>8.7</strong></div>
          </div>

          <div className="candidate-mini-profile">
            <span className="candidate-mini-badge">PROFILE 360°</span>
            <svg viewBox="0 0 360 430" role="img" aria-label="Candidate illustration">
              <defs><linearGradient id="candidateShirt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0f8d78"/><stop offset="1" stopColor="#176bc3"/></linearGradient><linearGradient id="candidateSkin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2c4a4"/><stop offset="1" stopColor="#d89e79"/></linearGradient></defs>
              <circle cx="180" cy="120" r="68" fill="url(#candidateSkin)"/><path d="M115 110c4-62 42-85 78-81 47 5 67 38 58 94-18-24-39-36-68-36-28 0-49 8-68 23z" fill="#142a31"/><path d="M145 182h70l12 49h-94z" fill="url(#candidateSkin)"/><path d="M72 430c2-114 51-192 108-192 62 0 107 75 108 192z" fill="url(#candidateShirt)"/><path d="M137 237l43 55 43-55" fill="#fff" opacity=".95"/><path d="M157 291l23 33 23-33 11 139h-69z" fill="#f3f7f7" opacity=".92"/><circle cx="155" cy="121" r="5" fill="#253239"/><circle cx="205" cy="121" r="5" fill="#253239"/><path d="M157 156c14 12 33 12 47 0" fill="none" stroke="#7e4d3a" strokeWidth="4" strokeLinecap="round"/>
            </svg>
            <div><strong>Job-ready candidate</strong><span>Profile • Skills • Resume • Interview</span></div>
          </div>

          <div className="candidate-snapshot">
            <div className="candidate-snapshot-head"><div><span>YOUR</span><h3>Employability Snapshot</h3></div><b><i/> LIVE</b></div>
            <div className="candidate-score-cards"><div><span>Employability</span><strong>78%</strong><small>↑ +6 this month</small></div><div><span>Resume Score</span><strong>84%</strong><small>✓ ATS-ready</small></div></div>
            <Progress label="Skill readiness" value={68}/><Progress label="Interview readiness" value={74}/>
            <div className="candidate-next-action"><span>↗</span><div><small>NEXT BEST ACTION</small><strong>Improve cloud & deployment skills</strong></div><button onClick={quickLogin}>View</button></div>
          </div>

          <button className="candidate-floating-card candidate-resume-float" onClick={quickLogin}><span>▤</span><div><small>Resume AI</small><strong>3 suggestions ready</strong></div></button>
          <button className="candidate-floating-card candidate-interview-float" onClick={quickLogin}><span>◉</span><div><small>Interview</small><strong>AI + Human ready</strong></div></button>
          <div className="candidate-match-bubble"><span>✓</span><div><strong>92%</strong><small>Job Match</small></div></div>
        </div>
      </div>
    </section>

    <section className="candidate-trust-strip"><span>Built around people, not just jobs.</span><b>✦ Resume AI</b><b>◈ Skill Intelligence</b><b>◉ Interview AI</b><b>↗ Career Guidance</b><b>◎ Job Matching</b></section>

    <section className="candidate-section" id="features">
      <div className="candidate-section-title"><div className="candidate-eyebrow"><i/> EVERYTHING YOU NEED</div><h2>Your complete <em>career-growth toolkit.</em></h2><p>One employability profile powers every experience across TalentBridge AI.</p></div>
      <div className="candidate-feature-grid">{features.map(([title,desc,route,num,icon])=><button className="candidate-feature-card" key={title} onClick={quickLogin}><div><span>{num}</span><i>{icon}</i></div><h3>{title}</h3><p>{desc}</p><footer><span>Explore tool</span><b>↗</b></footer></button>)}</div>
    </section>

    <section className="candidate-intelligence" id="resume-tools">
      <div className="candidate-intelligence-image"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=88" alt="Professionals collaborating"/><div/><span>✦ AI Career Intelligence</span></div>
      <div className="candidate-intelligence-copy"><div className="candidate-eyebrow"><i/> BUILT FOR YOUR CAREER</div><h2>Not just another <em>job portal.</em></h2><p>TalentBridge AI understands your complete professional profile and continuously helps you become more employable.</p><div className="candidate-intelligence-points"><div><span>01</span><p>AI analyses your profile, skills and career goals.</p></div><div><span>02</span><p>Your readiness score improves as you take action.</p></div><div><span>03</span><p>Better profile signals lead to stronger job matches.</p></div></div></div>
    </section>

    <section className="candidate-interview-section" id="interviews">
      <div className="candidate-interview-copy"><div className="candidate-eyebrow light"><i/> INTERVIEW INTELLIGENCE</div><h2>Practice with AI.<br/><em>Interview with humans.</em></h2><p>Choose AI Mock Interview for role-based practice and instant feedback, or Human Interview for a scheduled live interview with a recruiter or interviewer.</p><button onClick={quickLogin}>Open Interview Center <span>→</span></button></div>
      <div className="candidate-interview-modes"><div><span>✦</span><b>AI Interview</b><small>Role questions • scoring • instant feedback</small></div><div><span>◉</span><b>Human Interview</b><small>Live room • schedule • interviewer feedback</small></div></div>
    </section>

    <section className="candidate-journey" id="jobs-section">
      <div className="candidate-journey-copy"><div className="candidate-eyebrow"><i/> ONE PROFILE. CONTINUOUS IMPROVEMENT.</div><h2>From first profile to <em>job-ready candidate.</em></h2><p>Your TalentBridge profile evolves as you improve your resume, build skills, practice interviews and apply to jobs.</p><button onClick={quickLogin}>Create Free Profile <span>↗</span></button></div>
      <div className="candidate-journey-card">{['Create your profile','Build & score resume','Analyse skill gaps','Practice AI / Human interviews','Discover matching jobs'].map((step,i)=><div key={step}><span>{String(i+1).padStart(2,'0')}</span><div><strong>{step}</strong><small>{['Your digital employability profile','AI suggestions + ATS readiness','Target-role skill comparison','AI practice or live interview','Apply with your strongest profile'][i]}</small></div><b>↗</b></div>)}</div>
    </section>

    <section className="candidate-employer-band" id="employers">
      <div><div className="candidate-eyebrow light"><i/> FOR EMPLOYERS</div><h2>Discover job-ready talent with <em>better signals.</em></h2><p>Use Talent Intelligence to find, compare and shortlist candidates using skills, resume quality, employability score and interview signals.</p><button onClick={quickLogin}>View Employer Portal <span>↗</span></button></div>
      <div className="candidate-employer-image"><img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=88" alt="Recruitment team"/><div/><aside><strong>360°</strong><span>Candidate Intelligence</span><small>Skills + Resume + Interview + Employability</small></aside></div>
    </section>

    <section className="candidate-final-cta"><div className="candidate-kicker"><i/> YOUR NEXT CAREER MOVE STARTS HERE</div><h2>Build a stronger profile.<br/><em>Become opportunity-ready.</em></h2><p>Create your free TalentBridge profile and let AI guide your next career move.</p><div><button onClick={quickLogin}>Create Free Profile <span>→</span></button><button className="candidate-outline-btn" onClick={quickLogin}>Try Resume AI</button></div></section>

    <footer className="candidate-footer"><div><Logo light/><p>Empowering Talent. Enabling Employment.</p><span>AI-powered employability intelligence for candidates and employers.</span></div><div><strong>Candidates</strong><button onClick={quickLogin}>Resume AI</button><button onClick={quickLogin}>Skill Gap</button><button onClick={quickLogin}>Mock Interview</button><button onClick={quickLogin}>Smart Jobs</button></div><div><strong>Platform</strong><button onClick={quickLogin}>Candidate Login</button><button onClick={quickLogin}>Employer Portal</button><button onClick={quickLogin}>Admin</button></div><small>© 2026 TalentBridge AI. UI prototype.</small></footer>
  </div>
}

function Sidebar({ title, role, active, setActive, items, onLogout }) {
  return <aside className="sidebar">
    <Logo light />
    <div className="side-role"><span>{role}</span><strong>{title}</strong></div>
    <nav>{items.map(([key,label,icon])=><button key={key} className={active===key?'active':''} onClick={()=>setActive(key)}><i>{icon}</i>{label}</button>)}</nav>
    <button className="logout-btn" onClick={onLogout}>↪ Logout</button>
  </aside>
}

function PortalShell({ children, sidebar, title, subtitle, user }) {
  return <div className="portal">
    {sidebar}
    <main className="portal-main">
      <header className="portal-top"><div><h1>{title}</h1><p>{subtitle}</p></div><div className="profile-chip"><span>{user?.name?.[0] || 'U'}</span><div><b>{user?.name}</b><small>{user?.role}</small></div></div></header>
      {children}
    </main>
  </div>
}

function Admin({ db, setDb, user, onLogout }) {
  const [active, setActive] = useState('dashboard')
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null)

  const mutate = fn => setDb(prev => { const next = structuredClone(prev); fn(next); saveDB(next); return next })

  const stats = [
    ['Candidates', db.candidates.length, 'Registered talent', '◎'],
    ['Employers', db.employers.length, 'Company accounts', '▦'],
    ['Open Jobs', db.jobs.filter(j=>j.status==='OPEN').length, 'Currently hiring', '⌁'],
    ['Interviews', db.interviews.length, 'AI + human tracked', '◉']
  ]

  const filteredCandidates = db.candidates.filter(c => `${c.name} ${c.email} ${c.role}`.toLowerCase().includes(search.toLowerCase()))

  const addCandidate = e => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    mutate(d => d.candidates.unshift({
      id: `C-${Date.now().toString().slice(-4)}`,
      name: f.get('name'), email: f.get('email'), role: f.get('role'),
      experience: Number(f.get('experience')||0), score: 60, resumeScore: 60, interviewScore: 0, status:'ACTIVE'
    }))
    setModal(null)
  }

  const section = {
    dashboard: <div className="dashboard-stack">
      <div className="stats-grid">{stats.map(s=><Stat key={s[0]} label={s[0]} value={s[1]} meta={s[2]} icon={s[3]}/>)}</div>
      <div className="two-col">
        <div className="panel"><div className="panel-title"><div><h3>Recent candidates</h3><p>Latest registered talent</p></div><button onClick={()=>setActive('candidates')}>View all</button></div>
          <div className="simple-list">{db.candidates.slice(0,4).map(c=><div key={c.id}><span className="avatar">{c.name[0]}</span><div><b>{c.name}</b><small>{c.role}</small></div><Badge>{c.score}%</Badge></div>)}</div>
        </div>
        <div className="panel"><div className="panel-title"><div><h3>Interview pipeline</h3><p>Live platform activity</p></div></div>
          <div className="metric-bars"><Progress label="Applications" value={76}/><Progress label="Shortlisted" value={58}/><Progress label="Interviewed" value={43}/><Progress label="Selected" value={28}/></div>
        </div>
      </div>
    </div>,
    candidates: <div className="panel">
      <div className="panel-title"><div><h3>Candidate Management</h3><p>Search, add, edit status and delete candidates.</p></div><button className="primary-btn compact" onClick={()=>setModal('candidate')}>+ Add Candidate</button></div>
      <div className="toolbar"><input placeholder="Search name, email or role..." value={search} onChange={e=>setSearch(e.target.value)}/><Badge>{filteredCandidates.length} results</Badge></div>
      <div className="table-wrap"><table><thead><tr><th>Candidate</th><th>Role</th><th>Experience</th><th>Score</th><th>Status</th><th>Actions</th></tr></thead><tbody>
        {filteredCandidates.map(c=><tr key={c.id}><td><b>{c.name}</b><small>{c.email}</small></td><td>{c.role}</td><td>{c.experience} yrs</td><td><Badge>{c.score}%</Badge></td><td><select value={c.status} onChange={e=>mutate(d=>{d.candidates.find(x=>x.id===c.id).status=e.target.value})}><option>ACTIVE</option><option>SUSPENDED</option></select></td><td><button className="danger-link" onClick={()=>mutate(d=>{d.candidates=d.candidates.filter(x=>x.id!==c.id)})}>Delete</button></td></tr>)}
      </tbody></table></div>
    </div>,
    employers: <div className="panel"><div className="panel-title"><div><h3>Employer Accounts</h3><p>Control company access and plans.</p></div></div><div className="table-wrap"><table><thead><tr><th>Company</th><th>Email</th><th>Plan</th><th>Status</th><th>Actions</th></tr></thead><tbody>{db.employers.map(e=><tr key={e.id}><td><b>{e.company}</b><small>{e.id}</small></td><td>{e.email}</td><td><Badge tone="blue">{e.plan}</Badge></td><td><select value={e.status} onChange={ev=>mutate(d=>{d.employers.find(x=>x.id===e.id).status=ev.target.value})}><option>ACTIVE</option><option>SUSPENDED</option></select></td><td><button className="danger-link" onClick={()=>mutate(d=>{d.employers=d.employers.filter(x=>x.id!==e.id)})}>Delete</button></td></tr>)}</tbody></table></div></div>,
    jobs: <div className="panel"><div className="panel-title"><div><h3>All Jobs</h3><p>Moderate job postings across employers.</p></div></div><div className="table-wrap"><table><thead><tr><th>Job</th><th>Company</th><th>Location</th><th>Applicants</th><th>Status</th><th>Actions</th></tr></thead><tbody>{db.jobs.map(j=><tr key={j.id}><td><b>{j.title}</b><small>{j.id}</small></td><td>{j.company}</td><td>{j.location}</td><td>{j.applicants}</td><td><select value={j.status} onChange={e=>mutate(d=>{d.jobs.find(x=>x.id===j.id).status=e.target.value})}><option>OPEN</option><option>CLOSED</option></select></td><td><button className="danger-link" onClick={()=>mutate(d=>{d.jobs=d.jobs.filter(x=>x.id!==j.id)})}>Delete</button></td></tr>)}</tbody></table></div></div>,
    interviews: <div className="panel"><div className="panel-title"><div><h3>Interview Oversight</h3><p>Monitor AI and live human interviews.</p></div></div>
      <div className="interview-cards">{db.interviews.map(i=>{const c=db.candidates.find(x=>x.id===i.candidateId); const e=db.employers.find(x=>x.id===i.employerId); return <div className="interview-row" key={i.id}><div className="interview-type">◉</div><div><b>{c?.name}</b><small>{i.type} • {e?.company || 'TalentBridge'} • {i.date} {i.time}</small></div><Badge tone={i.status==='COMPLETED'?'green':'blue'}>{i.status}</Badge><a className="table-btn" target="_blank" rel="noreferrer" href={`https://meet.jit.si/${i.room}`}>Join room</a></div>})}</div>
    </div>,
    payments: <div className="panel"><div className="panel-title"><div><h3>Payments</h3><p>Track candidate service payments.</p></div></div><div className="table-wrap"><table><thead><tr><th>ID</th><th>User</th><th>Service</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead><tbody>{db.payments.map(p=><tr key={p.id}><td>{p.id}</td><td>{p.user}</td><td>{p.service}</td><td>₹{p.amount}</td><td>{p.date}</td><td><Badge tone={p.status==='SUCCESS'?'green':'orange'}>{p.status}</Badge></td></tr>)}</tbody></table></div></div>,
    settings: <div className="panel settings-panel"><h3>Platform Settings</h3><p>This prototype stores data in your browser using localStorage.</p><button className="danger-btn" onClick={()=>{const n=resetDB();setDb(n)}}>Reset all demo data</button></div>
  }[active]

  return <PortalShell user={user} title={active[0].toUpperCase()+active.slice(1)} subtitle="TalentBridge platform control center"
    sidebar={<Sidebar title="Platform Admin" role="ADMIN" active={active} setActive={setActive} onLogout={onLogout} items={[
      ['dashboard','Dashboard','◫'],['candidates','Candidates','◎'],['employers','Employers','▦'],['jobs','Jobs','⌁'],['interviews','Interviews','◉'],['payments','Payments','₹'],['settings','Settings','⚙']
    ]}/>}>
      {section}
      {modal==='candidate' && <Modal title="Add Candidate" onClose={()=>setModal(null)}><form onSubmit={addCandidate} className="form-grid"><label>Name<input name="name" required/></label><label>Email<input name="email" type="email" required/></label><label>Target Role<input name="role" required/></label><label>Experience<input name="experience" type="number" min="0"/></label><button className="primary-btn" type="submit">Create Candidate</button></form></Modal>}
    </PortalShell>
}

function Employer({ db, setDb, user, onLogout }) {
  const [active, setActive] = useState('dashboard')
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null)
  const employerId = user.employerId
  const employer = db.employers.find(e=>e.id===employerId)
  const jobs = db.jobs.filter(j=>j.employerId===employerId)
  const jobIds = jobs.map(j=>j.id)
  const applications = db.applications.filter(a=>jobIds.includes(a.jobId))
  const interviews = db.interviews.filter(i=>i.employerId===employerId)
  const candidates = db.candidates.filter(c=>`${c.name} ${c.role} ${c.email}`.toLowerCase().includes(search.toLowerCase()))
  const mutate = fn => setDb(prev => { const next=structuredClone(prev); fn(next); saveDB(next); return next })

  const addJob = e => {
    e.preventDefault(); const f=new FormData(e.currentTarget)
    mutate(d=>d.jobs.unshift({id:`J-${Date.now().toString().slice(-4)}`,employerId,company:employer.company,title:f.get('title'),location:f.get('location'),type:f.get('type'),skills:f.get('skills'),status:'OPEN',applicants:0}))
    setModal(null)
  }

  const schedule = (candidateId) => {
    const jobId = jobs[0]?.id || ''
    const id = `I-${Date.now().toString().slice(-4)}`
    const tomorrow = new Date(Date.now()+86400000).toISOString().slice(0,10)
    mutate(d=>d.interviews.unshift({id,type:'HUMAN',candidateId,employerId,jobId,interviewer:user.name,date:tomorrow,time:'15:00',room:`TalentBridge-${id}`,status:'SCHEDULED',feedback:'',rating:''}))
    setActive('interviews')
  }

  const section = {
    dashboard:<div className="dashboard-stack">
      <div className="stats-grid"><Stat label="Open Jobs" value={jobs.filter(j=>j.status==='OPEN').length} meta="Active postings" icon="⌁"/><Stat label="Applications" value={applications.length} meta="Across your jobs" icon="◎"/><Stat label="Shortlisted" value={applications.filter(a=>a.stage==='SHORTLISTED').length} meta="Ready for next step" icon="✓"/><Stat label="Interviews" value={interviews.length} meta="Human interview rooms" icon="◉"/></div>
      <div className="two-col"><div className="panel"><div className="panel-title"><div><h3>Recent applications</h3><p>Your candidate pipeline</p></div></div><div className="simple-list">{applications.map(a=>{const c=db.candidates.find(x=>x.id===a.candidateId); return <div key={a.id}><span className="avatar">{c?.name?.[0]}</span><div><b>{c?.name}</b><small>{c?.role}</small></div><Badge tone="blue">{a.stage}</Badge></div>})}</div></div>
      <div className="panel"><div className="panel-title"><div><h3>Candidate quality</h3><p>Average TalentBridge signals</p></div></div><Progress label="Employability" value={82}/><Progress label="Resume quality" value={85}/><Progress label="Interview readiness" value={78}/></div></div>
    </div>,
    jobs:<div className="panel"><div className="panel-title"><div><h3>Job Postings</h3><p>Create, close or remove jobs.</p></div><button className="primary-btn compact" onClick={()=>setModal('job')}>+ Post Job</button></div><div className="table-wrap"><table><thead><tr><th>Role</th><th>Location</th><th>Skills</th><th>Applicants</th><th>Status</th><th>Action</th></tr></thead><tbody>{jobs.map(j=><tr key={j.id}><td><b>{j.title}</b><small>{j.id}</small></td><td>{j.location}</td><td>{j.skills}</td><td>{j.applicants}</td><td><select value={j.status} onChange={e=>mutate(d=>{d.jobs.find(x=>x.id===j.id).status=e.target.value})}><option>OPEN</option><option>CLOSED</option></select></td><td><button className="danger-link" onClick={()=>mutate(d=>{d.jobs=d.jobs.filter(x=>x.id!==j.id)})}>Delete</button></td></tr>)}</tbody></table></div></div>,
    candidates:<div className="panel"><div className="panel-title"><div><h3>Talent Search</h3><p>Search complete employability profiles and schedule interviews.</p></div></div><div className="toolbar"><input placeholder="Search role, candidate or email..." value={search} onChange={e=>setSearch(e.target.value)}/><Badge>{candidates.length} candidates</Badge></div><div className="candidate-grid">{candidates.map(c=><div className="candidate-card" key={c.id}><div className="candidate-card-head"><span className="avatar large">{c.name[0]}</span><Badge>{c.score}% match</Badge></div><h3>{c.name}</h3><p>{c.role} • {c.experience} yrs</p><Progress label="Resume" value={c.resumeScore}/><Progress label="Interview" value={c.interviewScore}/><div className="card-actions"><button onClick={()=>schedule(c.id)} className="primary-btn compact">Schedule Human Interview</button></div></div>)}</div></div>,
    applications:<div className="panel"><div className="panel-title"><div><h3>Applications</h3><p>Move candidates through your hiring pipeline.</p></div></div><div className="table-wrap"><table><thead><tr><th>Candidate</th><th>Job</th><th>Applied</th><th>Stage</th><th>Interview</th></tr></thead><tbody>{applications.map(a=>{const c=db.candidates.find(x=>x.id===a.candidateId);const j=db.jobs.find(x=>x.id===a.jobId);return <tr key={a.id}><td><b>{c?.name}</b><small>{c?.role}</small></td><td>{j?.title}</td><td>{a.appliedAt}</td><td><select value={a.stage} onChange={e=>mutate(d=>{d.applications.find(x=>x.id===a.id).stage=e.target.value})}><option>APPLIED</option><option>SHORTLISTED</option><option>INTERVIEW</option><option>SELECTED</option><option>REJECTED</option></select></td><td><button className="table-btn" onClick={()=>schedule(c.id)}>Schedule</button></td></tr>})}</tbody></table></div></div>,
    interviews:<div className="panel"><div className="panel-title"><div><h3>Human Interviews</h3><p>Shared live room, interviewer feedback and final rating.</p></div></div><div className="interview-cards">{interviews.map(i=>{const c=db.candidates.find(x=>x.id===i.candidateId); return <div className="interview-detail" key={i.id}><div className="interview-detail-top"><div><Badge tone="blue">HUMAN</Badge><h3>{c?.name}</h3><p>{i.date} • {i.time} • {i.interviewer}</p></div><Badge tone={i.status==='COMPLETED'?'green':'orange'}>{i.status}</Badge></div><div className="interview-actions"><a className="primary-btn compact" target="_blank" rel="noreferrer" href={`https://meet.jit.si/${i.room}`}>Join Live Room ↗</a><button className="secondary-btn compact" onClick={()=>{const feedback=prompt('Interviewer feedback:',i.feedback||'');const rating=prompt('Rating out of 5:',i.rating||''); mutate(d=>{const x=d.interviews.find(x=>x.id===i.id); x.feedback=feedback||''; x.rating=rating||''; x.status='COMPLETED'})}}>Complete + Feedback</button></div>{i.feedback&&<div className="feedback-box"><b>Feedback</b><p>{i.feedback}</p><span>Rating: {i.rating}/5</span></div>}</div>})}</div></div>,
    settings:<div className="panel settings-panel"><h3>Employer Settings</h3><p><b>{employer.company}</b><br/>{employer.email}<br/>Plan: {employer.plan}</p><Badge>{employer.status}</Badge></div>
  }[active]

  return <PortalShell user={user} title={active[0].toUpperCase()+active.slice(1)} subtitle={`${employer.company} hiring workspace`}
    sidebar={<Sidebar title={employer.company} role="EMPLOYER" active={active} setActive={setActive} onLogout={onLogout} items={[
      ['dashboard','Dashboard','◫'],['jobs','Job Postings','⌁'],['candidates','Talent Search','◎'],['applications','Applications','✓'],['interviews','Human Interviews','◉'],['settings','Settings','⚙']
    ]}/>}>
    {section}
    {modal==='job'&&<Modal title="Post New Job" onClose={()=>setModal(null)}><form onSubmit={addJob} className="form-grid"><label>Job Title<input name="title" required/></label><label>Location<input name="location" required/></label><label>Employment Type<select name="type"><option>Full-time</option><option>Contract</option><option>Internship</option></select></label><label>Skills<input name="skills" required placeholder="React, Node.js, SQL..."/></label><button className="primary-btn" type="submit">Publish Job</button></form></Modal>}
  </PortalShell>
}

function AIInterview({ db, setDb, candidate }) {
  const [role, setRole] = useState(candidate?.role || 'Frontend Developer')
  const questions = aiQuestionBank[role] || aiQuestionBank['Frontend Developer']
  const [started, setStarted] = useState(false)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [answer, setAnswer] = useState('')
  const [done, setDone] = useState(false)

  const submitAnswer = () => {
    const q=questions[index], score=scoreAnswer(answer,q.keywords)
    const next=[...answers,{question:q.q,answer,score}]
    setAnswers(next); setAnswer('')
    if(index===questions.length-1){
      const avg=Math.round(next.reduce((a,b)=>a+b.score,0)/next.length)
      const session={id:`AI-${Date.now()}`,candidateId:candidate.id,role,score:avg,date:new Date().toISOString().slice(0,10),answers:next}
      const n=structuredClone(db); n.aiSessions.unshift(session); const c=n.candidates.find(x=>x.id===candidate.id); if(c)c.interviewScore=avg; saveDB(n); setDb(n); setDone(true)
    } else setIndex(index+1)
  }

  if(done){
    const avg=Math.round(answers.reduce((a,b)=>a+b.score,0)/answers.length)
    return <div className="ai-result"><div className="result-score"><small>AI INTERVIEW SCORE</small><strong>{avg}%</strong><Badge tone={avg>=70?'green':'orange'}>{avg>=80?'Strong':'Keep improving'}</Badge></div><div className="result-list">{answers.map((a,i)=><div key={i}><span>{i+1}</span><div><b>{a.question}</b><p>{a.answer}</p></div><Badge tone={a.score>=70?'green':'orange'}>{a.score}%</Badge></div>)}</div><button className="primary-btn" onClick={()=>{setStarted(false);setDone(false);setIndex(0);setAnswers([])}}>Practice Again</button></div>
  }

  if(!started) return <div className="interview-start-card"><div className="big-icon">✦</div><Badge>AI INTERVIEW</Badge><h2>Practice with an AI interviewer.</h2><p>Select your role. The local prototype engine asks role-based questions and scores your answer against expected concepts, clarity and answer depth.</p><label>Interview role<select value={role} onChange={e=>setRole(e.target.value)}>{Object.keys(aiQuestionBank).map(r=><option key={r}>{r}</option>)}</select></label><button className="primary-btn large" onClick={()=>setStarted(true)}>Start AI Interview →</button><div className="notice">Production note: this demo scores locally. For generative follow-up questions and semantic scoring, connect this screen to a secure backend LLM API.</div></div>

  const q=questions[index]
  return <div className="ai-room"><div className="ai-room-head"><div><Badge>AI INTERVIEW</Badge><h3>{role}</h3></div><span>Question {index+1} / {questions.length}</span></div><div className="ai-avatar">AI</div><h2>{q.q}</h2><p>Answer as if you are speaking to an interviewer. Explain your reasoning and include a practical example when possible.</p><textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Type your interview answer here..."/><div className="ai-room-footer"><span>{answer.trim()?answer.trim().split(/\s+/).length:0} words</span><button disabled={!answer.trim()} className="primary-btn" onClick={submitAnswer}>{index===questions.length-1?'Finish Interview':'Submit & Next →'}</button></div></div>
}

function Candidate({ db, setDb, user, onLogout }) {
  const [active, setActive] = useState('dashboard')
  const candidate=db.candidates.find(c=>c.id===user.candidateId) || db.candidates[0]
  const human=db.interviews.filter(i=>i.candidateId===candidate.id)
  const sessions=db.aiSessions.filter(s=>s.candidateId===candidate.id)
  const openJobs=db.jobs.filter(j=>j.status==='OPEN')
  const mutate=fn=>setDb(prev=>{const n=structuredClone(prev);fn(n);saveDB(n);return n})

  const section={
    dashboard:<div className="dashboard-stack"><div className="welcome-card"><div><Badge>PROFILE 360°</Badge><h2>Hello, {candidate.name.split(' ')[0]}.</h2><p>Your profile is moving in the right direction. Continue improving the signals employers can see.</p><button className="primary-btn" onClick={()=>setActive('interviews')}>Practice Interview →</button></div><div className="ring"><span>{candidate.score}%</span><small>Employability</small></div></div>
      <div className="stats-grid"><Stat label="Employability" value={`${candidate.score}%`} meta="Overall profile" icon="◎"/><Stat label="Resume Score" value={`${candidate.resumeScore}%`} meta="ATS readiness" icon="▤"/><Stat label="Interview" value={`${candidate.interviewScore}%`} meta="Latest score" icon="◉"/><Stat label="Job Matches" value={openJobs.length} meta="Open opportunities" icon="⌁"/></div>
    </div>,
    interviews:<div className="candidate-interview-page"><div className="section-head portal-section-head"><Badge>INTERVIEW CENTER</Badge><h2>Choose how you want to <em>interview.</em></h2><p>AI is for practice and instant feedback. Human is for live scheduled interviews with recruiters or interviewers.</p></div><div className="interview-choice"><button onClick={()=>setActive('ai')}><span>✦</span><div><Badge>AI MODE</Badge><h3>AI Mock Interview</h3><p>Practice anytime with role-based questions and instant scoring.</p></div><i>→</i></button><button onClick={()=>setActive('human')}><span>◉</span><div><Badge tone="blue">HUMAN MODE</Badge><h3>Live Human Interview</h3><p>Join scheduled recruiter/interviewer rooms and track feedback.</p></div><i>→</i></button></div></div>,
    ai:<AIInterview db={db} setDb={setDb} candidate={candidate}/>,
    human:<div className="panel"><div className="panel-title"><div><h3>Human Interviews</h3><p>Use the same room link as your employer/interviewer.</p></div><button onClick={()=>setActive('interviews')}>← Interview Center</button></div>{human.length===0?<div className="empty-state"><span>◉</span><h3>No human interview scheduled yet.</h3><p>When an employer schedules you, the live room will appear here.</p></div>:<div className="interview-cards">{human.map(i=>{const e=db.employers.find(x=>x.id===i.employerId);const j=db.jobs.find(x=>x.id===i.jobId);return <div className="interview-detail" key={i.id}><div className="interview-detail-top"><div><Badge tone="blue">LIVE HUMAN</Badge><h3>{j?.title || 'Human Interview'}</h3><p>{e?.company} • {i.date} • {i.time}</p></div><Badge tone={i.status==='COMPLETED'?'green':'orange'}>{i.status}</Badge></div><a className="primary-btn compact" target="_blank" rel="noreferrer" href={`https://meet.jit.si/${i.room}`}>Join Interview Room ↗</a>{i.feedback&&<div className="feedback-box"><b>Interviewer feedback</b><p>{i.feedback}</p><span>Rating: {i.rating}/5</span></div>}</div>})}</div>}</div>,
    jobs:<div className="panel"><div className="panel-title"><div><h3>Smart Jobs</h3><p>Apply to open opportunities.</p></div></div><div className="job-grid">{openJobs.map(j=>{const applied=db.applications.some(a=>a.jobId===j.id&&a.candidateId===candidate.id);return <div className="job-card" key={j.id}><Badge>{j.type}</Badge><h3>{j.title}</h3><p>{j.company} • {j.location}</p><small>{j.skills}</small><button disabled={applied} className={applied?'secondary-btn compact':'primary-btn compact'} onClick={()=>mutate(d=>{d.applications.unshift({id:`A-${Date.now().toString().slice(-4)}`,jobId:j.id,candidateId:candidate.id,stage:'APPLIED',appliedAt:new Date().toISOString().slice(0,10)});const x=d.jobs.find(x=>x.id===j.id);x.applicants=(x.applicants||0)+1})}>{applied?'Applied ✓':'Apply Now →'}</button></div>})}</div></div>,
    results:<div className="panel"><div className="panel-title"><div><h3>AI Interview History</h3><p>Your completed AI practice sessions.</p></div></div>{sessions.length===0?<div className="empty-state"><span>✦</span><h3>No AI interviews completed.</h3><p>Complete a mock interview to see your score history.</p></div>:<div className="simple-list">{sessions.map(s=><div key={s.id}><span className="avatar">AI</span><div><b>{s.role}</b><small>{s.date}</small></div><Badge>{s.score}%</Badge></div>)}</div>}</div>
  }[active]

  return <PortalShell user={user} title={active==='ai'?'AI Interview':active==='human'?'Human Interview':active[0].toUpperCase()+active.slice(1)} subtitle="Your TalentBridge career workspace"
    sidebar={<Sidebar title={candidate.name} role="CANDIDATE" active={active==='ai'||active==='human'?'interviews':active} setActive={setActive} onLogout={onLogout} items={[
      ['dashboard','Dashboard','◫'],['interviews','Interviews','◉'],['jobs','Smart Jobs','⌁'],['results','AI Results','✦']
    ]}/>}>{section}</PortalShell>
}

export default function App(){
  const [route,setRoute]=useState(routeFromHash())
  const [db,setDb]=useState(loadDB())
  const [user,setUser]=useState(()=>{try{return JSON.parse(sessionStorage.getItem('tb-user'))}catch{return null}})

  React.useEffect(()=>{const fn=()=>setRoute(routeFromHash());window.addEventListener('hashchange',fn);return()=>window.removeEventListener('hashchange',fn)},[])
  const login=u=>{setUser(u);sessionStorage.setItem('tb-user',JSON.stringify(u))}
  const logout=()=>{setUser(null);sessionStorage.removeItem('tb-user');go('landing')}

  if(route==='landing') return <Landing/>
  if(route==='login') return <Login onLogin={login}/>
  if(route==='admin') return user?.role==='ADMIN'?<Admin db={db} setDb={setDb} user={user} onLogout={logout}/>:<Login onLogin={login}/>
  if(route==='employer') return user?.role==='EMPLOYER'?<Employer db={db} setDb={setDb} user={user} onLogout={logout}/>:<Login onLogin={login}/>
  if(route==='candidate') return user?.role==='CANDIDATE'?<Candidate db={db} setDb={setDb} user={user} onLogout={logout}/>:<Login onLogin={login}/>
  return <Landing/>
}

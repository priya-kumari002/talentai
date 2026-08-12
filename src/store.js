const KEY = 'talentbridge-functional-prototype-v1'

const seed = {
  candidates: [
    { id: 'C-1001', name: 'Aarav Mehta', email: 'aarav@example.com', role: 'Frontend Developer', experience: 2, score: 82, resumeScore: 86, interviewScore: 76, status: 'ACTIVE' },
    { id: 'C-1002', name: 'Sneha Rao', email: 'sneha@example.com', role: 'Business Analyst', experience: 1, score: 78, resumeScore: 81, interviewScore: 72, status: 'ACTIVE' },
    { id: 'C-1003', name: 'Rohan Das', email: 'rohan@example.com', role: 'Node.js Developer', experience: 3, score: 88, resumeScore: 90, interviewScore: 84, status: 'ACTIVE' },
    { id: 'C-1004', name: 'Ishita Singh', email: 'ishita@example.com', role: 'Digital Marketing Executive', experience: 2, score: 75, resumeScore: 79, interviewScore: 73, status: 'ACTIVE' }
  ],
  employers: [
    { id: 'E-2001', company: 'NovaStack Technologies', email: 'hr@novastack.example', status: 'ACTIVE', plan: 'Growth' },
    { id: 'E-2002', company: 'BlueOrbit Labs', email: 'talent@blueorbit.example', status: 'ACTIVE', plan: 'Starter' }
  ],
  jobs: [
    { id: 'J-3001', employerId: 'E-2001', company: 'NovaStack Technologies', title: 'Frontend Developer', location: 'Bengaluru', type: 'Full-time', skills: 'React, JavaScript, CSS', status: 'OPEN', applicants: 2 },
    { id: 'J-3002', employerId: 'E-2001', company: 'NovaStack Technologies', title: 'Node.js Developer', location: 'Hyderabad', type: 'Full-time', skills: 'Node.js, Express, PostgreSQL', status: 'OPEN', applicants: 1 },
    { id: 'J-3003', employerId: 'E-2002', company: 'BlueOrbit Labs', title: 'Business Analyst', location: 'Remote', type: 'Full-time', skills: 'SQL, Analytics, Communication', status: 'OPEN', applicants: 1 }
  ],
  applications: [
    { id: 'A-4001', jobId: 'J-3001', candidateId: 'C-1001', stage: 'SHORTLISTED', appliedAt: '2026-08-08' },
    { id: 'A-4002', jobId: 'J-3002', candidateId: 'C-1003', stage: 'INTERVIEW', appliedAt: '2026-08-09' },
    { id: 'A-4003', jobId: 'J-3003', candidateId: 'C-1002', stage: 'APPLIED', appliedAt: '2026-08-10' }
  ],
  interviews: [
    {
      id: 'I-5001',
      type: 'HUMAN',
      candidateId: 'C-1003',
      employerId: 'E-2001',
      jobId: 'J-3002',
      interviewer: 'Neha Sharma',
      date: '2026-08-14',
      time: '15:00',
      room: 'TalentBridge-I-5001',
      status: 'SCHEDULED',
      feedback: '',
      rating: ''
    }
  ],
  payments: [
    { id: 'P-6001', user: 'Aarav Mehta', service: 'Resume Download', amount: 79, status: 'SUCCESS', date: '2026-08-07' },
    { id: 'P-6002', user: 'Sneha Rao', service: 'AI Mock Interview', amount: 199, status: 'SUCCESS', date: '2026-08-08' },
    { id: 'P-6003', user: 'Rohan Das', service: 'Premium Profile', amount: 199, status: 'PENDING', date: '2026-08-11' }
  ],
  aiSessions: []
}

export function loadDB() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(seed))
      return structuredClone(seed)
    }
    return JSON.parse(raw)
  } catch {
    return structuredClone(seed)
  }
}

export function saveDB(db) {
  localStorage.setItem(KEY, JSON.stringify(db))
}

export function resetDB() {
  localStorage.setItem(KEY, JSON.stringify(seed))
  return structuredClone(seed)
}

export const demoUsers = {
  admin: { email: 'admin@talentbridge.ai', password: 'admin123', role: 'ADMIN', name: 'Platform Admin' },
  employer: { email: 'hr@novastack.example', password: 'employer123', role: 'EMPLOYER', name: 'NovaStack HR', employerId: 'E-2001' },
  candidate: { email: 'aarav@example.com', password: 'candidate123', role: 'CANDIDATE', name: 'Aarav Mehta', candidateId: 'C-1001' }
}

export const aiQuestionBank = {
  'Frontend Developer': [
    { q: 'Explain how React state differs from props.', keywords: ['state', 'props', 'component', 'mutable', 'read-only'] },
    { q: 'How would you improve the performance of a slow React page?', keywords: ['memo', 'lazy', 'code splitting', 'render', 'performance', 'cache'] },
    { q: 'What is the difference between == and === in JavaScript?', keywords: ['type', 'coercion', 'strict', 'equality'] },
    { q: 'How do you make a UI accessible?', keywords: ['aria', 'keyboard', 'semantic', 'contrast', 'screen reader'] }
  ],
  'Node.js Developer': [
    { q: 'Explain the Node.js event loop in simple terms.', keywords: ['event loop', 'non-blocking', 'async', 'callback', 'queue'] },
    { q: 'How would you secure an Express API?', keywords: ['jwt', 'validation', 'helmet', 'rate limit', 'authentication', 'authorization'] },
    { q: 'When would you use PostgreSQL transactions?', keywords: ['transaction', 'atomic', 'rollback', 'commit', 'consistency'] },
    { q: 'How would you investigate a slow API endpoint?', keywords: ['logs', 'query', 'index', 'profiling', 'latency', 'cache'] }
  ],
  'Business Analyst': [
    { q: 'How do you gather requirements from a non-technical stakeholder?', keywords: ['questions', 'requirements', 'stakeholder', 'document', 'validate'] },
    { q: 'How do you prioritize conflicting requirements?', keywords: ['priority', 'impact', 'business', 'stakeholder', 'risk'] },
    { q: 'What is your approach to writing acceptance criteria?', keywords: ['given', 'when', 'then', 'criteria', 'testable'] },
    { q: 'How would you use SQL in a business analysis task?', keywords: ['sql', 'data', 'query', 'validate', 'analysis'] }
  ],
  'Digital Marketing Executive': [
    { q: 'How would you measure the success of a Meta Ads campaign?', keywords: ['ctr', 'cpc', 'conversion', 'roas', 'cpa'] },
    { q: 'What is the difference between on-page and off-page SEO?', keywords: ['content', 'backlink', 'technical', 'keyword', 'authority'] },
    { q: 'How do you improve a landing page conversion rate?', keywords: ['cta', 'copy', 'a/b', 'speed', 'form', 'trust'] },
    { q: 'Which metrics do you monitor in Google Analytics?', keywords: ['users', 'sessions', 'conversion', 'engagement', 'traffic'] }
  ]
}

export function scoreAnswer(answer, keywords) {
  const text = (answer || '').toLowerCase()
  if (!text.trim()) return 0
  const matched = keywords.filter(k => text.includes(k.toLowerCase())).length
  const keywordScore = Math.round((matched / Math.max(keywords.length, 1)) * 70)
  const lengthBonus = Math.min(20, Math.floor(text.trim().split(/\s+/).length / 8) * 4)
  const structureBonus = /because|for example|first|second|therefore|however|result/i.test(text) ? 10 : 4
  return Math.min(100, keywordScore + lengthBonus + structureBonus)
}

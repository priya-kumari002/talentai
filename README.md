# TalentBridge AI — Functional Frontend Prototype

This is a self-contained Vite + React prototype with browser-persistent demo data.

## Included

### Candidate
- Candidate login
- Employability dashboard
- Smart Jobs + apply action
- Interview Center with **AI Interview** and **Human Interview**
- AI role selection, questions, answer capture, scoring and result history
- Human interview schedule list, shared room link and employer feedback

### Employer
- Employer login
- Dashboard
- Create / close / delete jobs
- Search candidate profiles
- Move applications through APPLIED / SHORTLISTED / INTERVIEW / SELECTED / REJECTED
- Schedule human interviews
- Shared live interview room using a Jitsi Meet room URL
- Interviewer feedback, rating and completion status
- Settings

### Admin
- Admin login
- Platform dashboard
- Candidate management
- Employer management
- Job moderation
- Interview oversight
- Payment list
- Reset demo data

## Demo logins

Admin:
- admin@talentbridge.ai
- admin123

Employer:
- hr@novastack.example
- employer123

Candidate:
- aarav@example.com
- candidate123

The login screen pre-fills the correct credentials when you choose a portal.

## Run

```bash
npm install
npm run dev
```

## Important production notes

1. This prototype stores data in `localStorage`. Replace this with your Node/Express/PostgreSQL backend for production.
2. The AI interview engine in this prototype is a **working local scoring engine** based on expected concepts, answer length and structure. For true LLM-generated follow-up questions, semantic evaluation, voice conversation and richer feedback, call your AI provider from a **secure backend**. Never put an API key in React.
3. Human interview rooms use a shared `meet.jit.si` room URL. Both candidate and interviewer can open the same room. For production, you can replace this with your own Jitsi deployment, Daily, Zoom SDK, Teams, Google Meet integration, or a custom WebRTC service.
4. Add real authentication, RBAC, audit logs, validation and server-side authorization before deployment.

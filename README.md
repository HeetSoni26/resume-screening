# HireIQ - Resume Screening AI

HireIQ is a full-stack Next.js application for AI-assisted resume screening.
It lets recruiters create jobs, upload resumes (PDF/DOCX), run screening, and review ranked candidates with score breakdowns.

## Tech Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Supabase client integration
- Resume parsing: `pdf-parse`, `mammoth`
- AI scoring: `groq-sdk` (with deterministic fallback scoring)
- Charts/UI: `recharts`, `framer-motion`, `lucide-react`

## Features

- Landing page + dashboard UX
- Job creation flow
- Resume upload and parsing API
- Candidate scoring API with weighted scoring
- Results table with shortlist/reject actions
- CSV export endpoint
- Email endpoint scaffolding with Resend

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GROQ_API_KEY=your_groq_api_key
RESEND_API_KEY=your_resend_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. Run development server:

```bash
npm run dev
```

4. Open:

`http://localhost:3000`

## Build

```bash
npm run build
```

## Main Screening Flow

1. Go to `Dashboard -> Jobs -> Job Screening`
2. Upload PDF/DOCX resumes
3. Click **Start AI Screening**
4. Review candidate scores in the results page

## Notes

- Deterministic local scoring is used when external AI is unavailable.
- `.env.local`, `.next`, and `node_modules` should not be committed.

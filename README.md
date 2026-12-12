# ZAMREN SAI (Sambilila AI)

AI-driven academic triage and on-demand campus micro-tutoring for Zambian universities.
Built for the **ZAMREN Week 2027 Hackathon, Challenge 1: AI-Powered Teaching, Learning and Student Success**.

"Sambilila" is Bemba for learning. SAI is your personal tutor: a Socratic AI first, a verified peer tutor when you need one.

## Features

**Student**
- Pick a course (CSC 2101, MAT 1100), paste or upload notes and a problem.
- Socratic AI chat that never gives direct answers and quotes your own notes.
- 3-question micro-diagnostic that pinpoints the conceptual bottleneck.
- Whiteboard where the AI draws step-by-step diagrams (call stack, recursion tree, linked list, factorising, inequalities) with playback, plus pen, shapes, text, eraser and clear. "Ask AI to Review My Sketch".

**Live tutor dispatch (Yango-style)**
- Failing the diagnostic, or "Connect with a Live Tutor Now", generates an AI Handoff Brief (course and topic, diagnosed gap, whiteboard snapshot).
- In-person campus meetup (choose a zone) or low-bandwidth whiteboard + audio.
- Radar matching animation, tutor ratings, department badges and ETA.
- Tutor view: online/offline and zone, incoming request with 30-second accept/decline, shared live whiteboard, 15-minute timer, 2-question post-session check.

**Lecturer**
- Topic bottleneck heatmap (48 hours), at-risk anonymised student list, impact metrics (match time, pre/post quiz improvement, integrity blocks), live activity feed, schedule targeted tutorial.

## Tech stack

React 18 + TypeScript, Vite, Tailwind CSS, lucide-react, SVG whiteboard. No backend needed for the demo.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks and writes a single-file build to dist/index.html
npm run preview
```

## Demo with three tabs

Open the app in three tabs of the **same browser**, then choose a role in each from the top bar (Student, Tutor, Lecturer).
State syncs live through `localStorage` + `BroadcastChannel`; the role is stored per tab (`sessionStorage`).

1. Tutor tab: switch **Online**.
2. Student tab: **Load sample**, start the tutor, fail the diagnostic (or click **Connect with a Live Tutor Now**), then **Find a tutor now**.
3. Tutor tab: accept the popup within 30 seconds. Draw together on the shared whiteboard.
4. End the session, answer the 2-question check, and watch the Lecturer tab update.

Solo demo buttons: **Simulate a tutor** (student side) and **Demo: simulate an incoming request** (tutor side). **Reset demo data** is in the AI settings menu.

## AI integration

All AI calls live in `src/ai.ts`:

- **Demo mode (default):** deterministic, offline Socratic engine, no latency or network needed.
- **Live mode:** calls the Anthropic Messages API from the browser with your own key (kept in `localStorage`, never committed). Any error or a timeout over 9 seconds falls back to demo mode.

The Socratic guardrails are in `SOCRATIC_SYSTEM_PROMPT`. For production, move LLM calls behind your own server so keys are never exposed to the browser.

## Project structure

```
src/
  App.tsx            login, role switcher, header, footer, AI settings
  StudentView.tsx    setup, chat, diagnostic, dispatch, radar matching
  TutorView.tsx      online toggle, incoming request popup
  Session.tsx        shared session, verification check, summary, handoff brief
  LecturerView.tsx   heatmap, at-risk list, impact metrics
  Whiteboard.tsx     SVG whiteboard and AI scene renderer
  store.ts           localStorage + BroadcastChannel real-time store
  ai.ts              LLM service layer with offline fallback
  data.ts            courses, topics, diagrams, analytics seed
```

## Publish with GitHub Pages

A workflow is included at `.github/workflows/deploy.yml`. Push to `main`, then in the repository go to
**Settings, Pages, Source: GitHub Actions**. The site appears at `https://<your-username>.github.io/<repo-name>/`.

## Prototype limits

ZAMREN identity federation is mocked, notes upload accepts text files only, tutor and lecturer data are simulated and seeded, and real-time sync works across tabs of one browser. A production version would add real SSO, a backend (for example Supabase Realtime) and server-side LLM calls.

## Ethics

AI responses use Socratic scaffolding (hints and questions, never direct homework answers) to uphold university academic integrity policies. Lecturer dashboards show anonymised data only.

## License

MIT

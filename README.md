# SkillBridge AI — Assess. Guide. Upskill. Stand Out.

**Secure Examination Integrity & Personalized Career-Readiness Ecosystem**
Cognizant Technoverse 2026 (Unstop) · EdTech · Secure Assessment · Career AI

> Most EdTech operates in silos: proctoring tools only police tests, career
> portals only list generic courses. SkillBridge AI closes the loop —
> **Verify → Diagnose → Guide**: proctored scores feed an AI skill-gap engine
> that benchmarks you against a target company and produces a personal roadmap.

## AWS Amplify Your Ideas entry (#social-good)

Deployed on **AWS Amplify** (free tier, static hosting via `amplify.yml`).
Live app: https://skillbridge-ai.amplify.app/ · Demo video and Builder Center article links are in the submission.
Category: #social-good — education. Licence: MIT (see LICENSE).

## Run it (30 seconds, no build step)

```bash
# any static server works
python -m http.server 8000
# open http://localhost:8000
```

Camera proctoring needs `localhost` or HTTPS (browser rule for `getUserMedia`).
Everything else works from the file directly.

### Chrome extension (Manifest V3)
1. `chrome://extensions` → enable **Developer mode**
2. **Load unpacked** → select the `extension/` folder
3. Pin **SkillBridge Exam Guard**, click **Arm for exam** before an exam,
   **Disarm** after. Events + 3-tier badge count show in the popup.

## What's real in this MVP (Phase 1)

| Module | Status |
|---|---|
| Student 9-module dashboard (skills, track, certs, roadmap, projects, companies, gaps, readiness, achievements) | ✅ Working, state persists in `localStorage` |
| 8 career tracks with blueprints + honestly-tiered certifications | ✅ Working |
| Secure exam: consent + webcam preview, fullscreen, timer, MCQ + auto-graded coding question | ✅ Working (JS graded locally against 5 tests) |
| Integrity monitoring: tab switch, focus loss, copy/paste/cut, right-click, fullscreen exit — timestamped log | ✅ Working in-page **and** in the MV3 extension |
| 3-tier escalation (warn → invigilator alert → pause for human review) | ✅ Working |
| Company skill-gap engine (Microsoft, Google, Amazon, TCS, Infosys, Startup) with Required/Preferred/Recommended/Differentiator tiers | ✅ Working, driven by verified exam score |
| Faculty proctoring dashboard | ✅ Your real session + clearly-labelled demo cohort rows |
| Verified Achievement Passport + copyable recruiter summary | ✅ Working |

## Honest scope — Phase 2 (not faked here)

- **Judge0 sandbox** for multi-language code execution (MVP grades JS locally)
- **OpenCV / MediaPipe** face verification, multi-face & gaze detection
  (MVP shows the consented camera feed; it does not run face recognition)
- **FastAPI + PostgreSQL** backend, accounts, central intelligence DB
- **Live job-posting parser** for company requirements (MVP uses curated bars)
- AI mock interviews, GitHub/LinkedIn/resume analysers, certificate verification
- ChromeOS kiosk mode for high-stakes OS-level lockdown — a browser extension
  honestly cannot lock the whole OS, and we say so in the product.

## Architecture (target)

```
Student / Faculty / Recruiter UI (React)
        │  REST
FastAPI ── PostgreSQL (scores, integrity logs, achievements)
   ├── Judge0 code sandbox
   ├── OpenCV/MediaPipe proctoring service (WebRTC frames)
   └── Skill-gap engine (verified scores × company requirement graph)
Chrome MV3 extension ── integrity events ──▶ Faculty dashboard (live)
```

## The five questions SkillBridge answers

1. What do I know? — proctored coding & practical assessments
2. Where am I lacking? — AI skill-gap & benchmark detection
3. Which career fits? — 8 data-backed tracks
4. What do I need? — skills, projects, certs, company criteria (honest tiers)
5. How do I stand out? — personalized roadmap & verified portfolio

**Final vision:** SkillBridge AI doesn't just recommend courses — it tells
students *what* to learn, *why* they need it, *where* to learn it, *how* to
prove it, and *what to do next*.

## Design effects

Animated effects adapted from [React Bits](https://github.com/DavidHDev/react-bits)
by David Haz (MIT + Commons Clause License): Aurora background, GradientText,
ShinyText, BlurText hero, SpotlightCard, CountUp readiness, ClickSpark,
StarBorder, and AnimatedContent reveals — ported to vanilla CSS/JS so the MVP
stays a single static file. Components are used inside this application only;
they are not sold or redistributed as a library.

## Coding examination (v2)

Dedicated exam window: student profile, instructions, 3 coding questions
(question-bank draw for Q2, adaptive difficulty for Q3), 45-minute timer,
multi-language editor (C, C++, Java, Python, JavaScript) with line numbers,
Tab indentation and autosave. Run = visible tests; Submit answer = visible +
hidden tests; hidden details revealed only after final submission.
Execution tries the Judge0 CE sandbox (token + polling); JavaScript also
grades locally if Judge0 is unreachable. Grading is a 100-mark rubric
(Correctness 40, Logic 20, Code quality 15, Efficiency 15, Edge cases 10)
from deterministic test results + rule-based code analysis — the LLM grading
layer is Phase 2, and faculty can override any grade with a recorded reason.
Includes explain-your-code verification and a skill-analysis report that
feeds the dashboard, gap engine and passport.

## UI v3

Light dual-color examination-platform theme (indigo + teal on white),
clean landing page with only the essentials, and a separate colorful
login page (student/faculty role tabs, demo login). Dashboard, tracks,
exam, skill gap, faculty and passport appear only after login.
Demo auth is local-only; real accounts are Phase 2 (FastAPI + PostgreSQL).
React Bits text/cursor layer: RotatingText, DecryptedText, TextType,
VariableProximity, ScrollFloat, BlobCursor, Particles, Magnet,
TiltedCard, GlareHover and LogoLoop — cursor effects auto-disable
during the exam and respect prefers-reduced-motion.

## Demo Mode v4 — one class, two roles, one live loop

Seeded demo class (11 labelled demo students + You). Student home shows
next best action, attempt-history graph, class leaderboard, and teacher
assignments/announcements/feedback. Teacher view shows class overview,
skill heatmap, live monitor simulation, flagged review queue, per-student
drill-down (profile, skills, attempts, real code submission, rubric,
explain-your-code for the real student), assign/announce and feedback.
Header "Switch role" flips student/teacher for the demo; your real exam
submission appears on the teacher side immediately (shared local data).

## Premium v5 landing

Dark mesh hero stage with grain/grid, serif-italic display typography,
3D parallax product mockup (live exam window + floating score/integrity/
roadmap cards), stats strip, bento feature grid with real mini-visuals
(integrity log, rubric bars, roadmap steps, teacher heatmap), glass
header with logo mark. App logic unchanged.

## v6 React Bits recreation

Premium fonts (Space Grotesk display, Instrument Serif italic, Inter,
JetBrains Mono), Silk aurora canvas hero, SplashCursor, CircularText
badge, outline + TrueFocus headline, ScrollVelocity band, FlowingMenu
career tracks, ElectricBorder + PixelCard bento, macOS-style Dock.
Adapted from React Bits (David Haz, MIT + Commons Clause).

## v7+v8 — all PDF features + 10 creative simulation features

Recruiter/placement view, face detection (browser FaceDetector where
available, honest fallback), screenshot + typing-pattern integrity,
camera-loss pause, Career Compass quiz, live GitHub analyzer, resume
analyzer, certificate record, mock interview, OA simulator, daily
challenge/streak, QR passport, EN/Hindi/Kannada toggle; plus Career
Reality Simulator, AI Skill Twin, Reverse Interview, Confidence vs
Reality, AI Project Architect, Company Employee Simulator, Skill Battle
Arena, Career Failure Predictor, Proof-of-Skill Passport and AI Career
Time Machine in the Simulation Lab.

## Flagship: Career Reality Simulator

AI-Powered Real-World Career Training Engine across all 8 tracks, each
with its own virtual workplace/company and missions. Five stages:
Skill Twin assessment, personalized missions targeting the student's
weakest skills (one goal, different journeys), AI Senior Mentor hints,
performance evaluation (decision-making + hands-on work + independence),
adaptive difficulty. Mission evidence updates skills/readiness and the
Proof-of-Skill Passport.

## v9 realistic live-demo flow

Student registration with real details (name/USN/college/branch/target/
track) shown across exam, teacher, recruiter and passport; Exam Centre
card for today's examination; pre-exam system check; identity photo
capture from exam camera; guided live-demo checklist; hide-demo-class
(real-only) toggle; reset-my-data; JavaScript default language for
instant local grading reliability during live presentation.

## v10 weekly tests system

10 tests/week schedule; student weekly %; teacher Weekly Report
(per-test marks for whole class, ranks, absentees, needs-attention,
CSV export + print/PDF); recruiter Overall Year % only
(50% all tests + 30% recent + 20% best verified, consistency, trend,
percentile, integrity). Backend plan for real full class:
your_files/SkillBridge-Backend-Plan-Full-Class.md (Supabase).

## v11 anti-cheating lockdown

During exam: camera mandatory for verified attempt (demo no-camera
flagged), auto-fullscreen, copy/cut/paste/select/drag/right-click
blocked + logged, Ctrl/Cmd+C/V/X/A/S/P/U/F, devtools and PrintScreen
shortcuts blocked + logged, question text unselectable, moving identity
watermark (name/USN/time) as screenshot deterrent, covered/dark camera
detection, face detection, tab/fullscreen/focus monitoring, typing-burst
flag, leave-page warning. Honest limit: a second phone cannot be stopped
by any website — identity photo + face + watermark + explain-your-code
+ faculty review are the deterrents; ChromeOS kiosk is Phase 3.

## v12 learning session focus report

Optional + transparent, Tools view. No webcam attention detection —
looking away is never judged as distraction. Only browser signals:
tab/window switches, inactivity (no input 60s+), interruptions.
Live active/away/inactive bar; end-of-session focus report
(e.g. 60 min session = 42 active / 8 away / 10 inactive), saved
locally for self-reflection, never sent to teacher/recruiter.

## v13 login-first flow

Opening the link shows the separate colorful login page first
(Student/Faculty/Recruiter). Only after login does the statement hero
("Degrees say qualified. We make you verified industry-ready.") and
the full app appear. Logout returns to the login page.

## v14 hero dashboard-only fix

Statement hero appears once after login on the dashboard/home view
only; every other page (exam, tracks, faculty...) opens directly
without repeating the hero above it.

## v15 activity heatmap

GitHub-style monthly heatmap on dashboard: one box per day of the
current month, green shades by activity count (login, exam submit,
learning session, missions), blank = no activity, today outlined,
streak + active-days stats, Less->More legend.

## v16 private museum of mistakes

Dashboard card, private to student. Auto-exhibit for every exam
question not fully passed + manual add. Each exhibit: what went
wrong, why, correct approach, similar retry challenge, overcome
status with retry + mark-overcome actions.

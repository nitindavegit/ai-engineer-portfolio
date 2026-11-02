# PRD — Nitin Dave · AI Engineer Portfolio

## Original Problem Statement
Create a portfolio for the job role "AI Engineering". White minimalistic design, great fonts, layout typography, scroll effects and animation. Should not feel like a boring template website. Trendy scroll animations, framer-motion, cool/trendy/new/unique/creative elements. Should feel like a $10k designer with 10+ years UI/UX experience designed it.

## Real Persona (swapped 2026-11-01 from assumed placeholder)
- **Nitin Dave** — AI Engineer | Multi-Agent Systems | LLM Applications | Backend Engineering
- Surat, India · nitindave2111@gmail.com · +91 9023734019
- GitHub: https://github.com/nitindavegit (33 repos) · LinkedIn: https://www.linkedin.com/in/nitindave
- BE Computer Engineering, Ghandhy Govt. Engineering College, Surat, 2023–2027, CGPA 9.09
- Infosys Springboard AI Project Intern (Feb–Apr 2026, AI compliance checker, 6-person agile team)
- Certs: DeepLearning.AI Deep Learning Specialization (2026), PW Skills DSA in C++ (2025)
- Projects: ClauseIQ (multi-agent contract review, Google ADK + Gemini 2.5), JobWise (AI hiring, FastAPI/React/PostgreSQL), ByteBrief (4-agent CrewAI news pipeline, repo: CREWAI-X-Agent), Manimate (prompt→Manim educational video, 3 stars)
- Resume PDF hosted at /resume.pdf (from user upload); footer Resume link + Say Hello mailto
- Portrait image: currently AI-generated placeholder — USER WILL PROVIDE OWN PHOTO LATER (swap Hero.jsx PORTRAIT const)
- User plans to request UI changes next (not yet specified)

## User Choices (from clarification)
- Content: invented realistic persona (not placeholder text) — "Arjun Nair, AI Engineer, Bengaluru"
- Typography: mixed — oversized display type with mono labels
- Scope: single immersive long-scroll experience
- Purely typographic + minimal, plus one interactive AI-themed 3D element
- Large profile photo at the start, merged into the background/theme
- Three.js 3D (first-class, not generic), framer-motion everywhere, best-in-class scroll effects

## Architecture
- Pure frontend (React 19 + CRA/craco). No backend routes, no DB needed for this scope.
- `lenis` (v1.3) for smooth momentum scrolling (lerp 0.05), integrated in App.js
- `framer-motion` 11 for masked reveals, scroll-linked parallax, word-reveal, hover micro-interactions
- Raw `three` (0.186) WebGL neural-particle field with custom GLSL shaders (no drei — Node 20 engine constraint)
- Fonts: Cabinet Grotesk (Fontshare), JetBrains Mono + Manrope + Instrument Serif (Google)
- Custom SVG asterisk logo mark, used as favicon + nav brand

## Sections (single scroll) — upgraded 2026-11-01 from user's reference sites
1. Preloader — Verris-inspired: "NITIN / DAVE" per-letter masked reveal + padded counter + hairline, curtain exit
2. Fixed nav — mix-blend-difference, live IST clock, lenis anchor scrolling
3. Hero — Kajo-scale type (17.5vw), masked line reveal, portrait merge + cursor tilt (interactive photo), scroll parallax
4. Editorial marquee — bigger (7xl), slow 55s loop
5. About — word-by-word scroll reveal, real stats (9.09 CGPA / 33 repos / 04 agents / 05 DL courses)
6. TurnCard (NEW — caring-slide #gear homage) — sticky 260vh; portrait card spins 360° on scroll then slides aside; "BUILDER FIRST." text reveals
7. Works — 4 rows (ClauseIQ/JobWise/ByteBrief/Manimate), cursor-following preview with gif-like flipbook (kenburns + treatment-shift frames; second-frame image generation failed to persist — 403 — so CSS treatment frames used instead), rows link to real GitHub repos
8. FoldDevice (NEW — Foldfolio homage, AI domain) — sticky 230vh; laptop/terminal unfolds (rotateX) on scroll showing Manimate studio + typed terminal lines
9. NeuralField — 6,000-node WebGL sphere (renumbered 04)
10. BlurWords (NEW — Aperture homage) — giant blurred drifting words (AGENTS/SYSTEMS/SHIPPED) behind crisp "Make it work. then make it beautiful."
11. Capabilities bento (05), Experience & education (06), Footer (07) — Mondragon per-letter staggered reveal on "LET'S BUILD something."

## Notes
- Image generation: first batch persisted fine; a later batch returned URLs that 403. If regenerating frames, verify with curl before wiring them in.
- Pending from user: their real photo (swap Hero.jsx + TurnCard.jsx PORTRAIT), further UI tweaks.

## Iteration 5 (2026-11-02)
- Cursor is now ALWAYS the plain difference-blend circle + single ↗ arrow (no dot/ring/text modes); scales up on interactive elements; auto-inverts on every background.
- Foldable phone section removed entirely (file deleted); sections renumbered 01–06.
- Stack bento cells each carry a live contextual figure (all currentColor so they invert on hover): pulsing agent node graph, cycling typewriter, rotating HTTP request log, animated loss-descent bars, shimmering device outline. Cells reveal with blur+y stagger.
- Journey is a scroll timeline: volt progress line draws down the rail with scroll (scaleY from section progress), node dots ignite volt as each row enters the reading zone, rows blur-in.
- Pending from user: real photo (Hero.jsx + TurnCard.jsx PORTRAIT).
- Preloader slowed to ~4.2s: plateau-eased counter, boot lines ("init portfolio.kernel" → "mounting agents — adk · crewai" → "decoding identity" → "ready ✓") with blinking volt block cursor, glyph-scramble decode of NITIN/DAVE.
- Cursor rebuilt to Verris spec: view-mode = 92px circle (bg-white + mix-blend-difference) with a white ArrowUpRight in a sibling difference layer — auto-inverts on any background (white circle/black arrow on dark, black circle/white arrow on light). No text.
- Hero headline now per-letter Mondragon reveal (y+rotate stagger) on AI / ENGINEER.
- FoldDevice rebuilt as a literal foldable phone (two halves, rotateY ±84° around center spine, device tilt + gloss sweep) opening into a ClauseIQ agent chat UI with volt risk chips — our domain's Foldfolio homage.
- Pending from user: real photo (Hero.jsx + TurnCard.jsx PORTRAIT).
- Works = Mason-Taylor style: in-flow 16:9 images, clip-wipe reveal (variants on inner; IO trap fixed — never put whileInView on a 100%-clipped/translated element, observe a static parent instead), parallax + kenburns so no photo is static, alternating 74% alignment, volt arrow on hover.
- Verris cursor: dot + difference ring + filled "VIEW ↗" circle on [data-cursor="view"].
- Preloader: glyph-scramble decode of NITIN / DAVE + padded counter + volt hairline.
- BigWord component (per-letter masked reveal, Mondragon) drives section headings: WORK / STACK / JOURNEY + footer.
- TurnCard moved to right after Hero (photo spins during the first scrolls).
- Manifesto words reveal blur(12px)→0 + opacity + y per word (Aperture).
- CountUp component: stats (9.09/33/04/05) and 6,000 node count animate.
- Third color added: electric cobalt `--volt` #2E2EFF (indices, periods, progress bar, terminal ✓, marquee asterisks).
- IO-trap pattern to remember: whileInView on an element that starts fully hidden by its own clip-path or a parent's overflow → IntersectionObserver ratio stays 0 → never fires. Fix: observe a static parent, animate children via variants.

## Motion Specs
- Masked reveals: y 110%→0, cubic-bezier(0.76,0,0.24,1), 1–1.1s, staggered
- WhileInView reveals: once, amount 0.2–0.6, ease [0.22,1,0.36,1]
- Custom cursor: dot + spring-lagged ring, mix-blend-difference (white → inverts)
- Film grain overlay 4.5%, reduced-motion fallbacks on CSS animations

## Verification (done)
- Desktop 1440 + mobile 390 screenshots across all sections; nav lenis scrolling; works hover preview; footer reveal fixed (IO-clip bug); mobile hero portrait + headline sizing fixed; no horizontal overflow; no console errors.
- Note: reveal animations take ~3.5s after load (preloader + staggered hero); capture timing must account for this.

## Backlog / Next
- Real links (GitHub/LinkedIn/X/Resume) once the user provides them
- Real projects & copy swap (data lives in Works.jsx / Experience.jsx arrays)
- Optional: project detail case-study pages; dark mode variant; SEO/OG tags with real domain

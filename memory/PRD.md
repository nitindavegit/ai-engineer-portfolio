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

## Sections (single scroll)
1. Preloader — rAF counter 0→100, masked slide-up exit
2. Fixed nav — mix-blend-difference, live Asia/Kolkata clock, lenis anchor scrolling
3. Hero — kinetic masked line-by-line reveal ("AI ✳ / ENGINEER."), duotone portrait merged via multiply + radial mask, scroll parallax, meta bar
4. Editorial marquee — slow 55s loop, mono/display mix
5. About — word-by-word opacity reveal tied to scroll progress, serif italic accents, stats band
6. Selected Work — 4 editorial rows (Orchestra, Second Brain, Pulse, Mimic), cursor-following image preview on desktop, inversion hover
7. Neural Field — 6,000-point WebGL sphere, drag-to-rotate, cursor repel shader, scroll-linked rotation, ghost typography behind
8. Capabilities — asymmetric aligned bento (7/5 + 4/4/4), invert-on-hover cells
9. Experience — 4 typographic timeline rows
10. Footer — giant masked "LET'S BUILD / something.", magnetic circular email button, socials, back-to-top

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

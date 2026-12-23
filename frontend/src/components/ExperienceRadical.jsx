import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import BigWord from "./BigWord";
import Asterisk from "./Asterisk";
import { useIsDesktop } from "../hooks/useIsDesktop";

const ROLES = [
    { years: "Feb–Apr 2026", role: "AI Project Intern", org: "Infosys Springboard · Virtual", note: "Built an AI contract-compliance checker in a six-person agile team.", ghost: "2026" },
    { years: "2023–2027", role: "B.E. Computer Eng.", org: "Ghandhy Govt. Engineering College", note: "Surat, CGPA 9.09.", ghost: "'23–27" },
    { years: "Jul–Aug 2025", role: "Quantum Computing", org: "NPTEL · IIT", note: "Quantum Algorithms and Qiskit: 78%, Top 5% of 1137.", ghost: "2025" },
];

const RECOG = [
    { title: "Deep Learning Specialization", sub: "DeepLearning.AI · Andrew Ng · 5 courses" },
    { title: "Google Agentic AI Program", sub: "Five-day intensive, hands-on agent builds" },
    { title: "DSA in C++", sub: "Physics Wallah · Decode C++ with DSA · 2025" },
    { title: "AICTE Virtual Internship", sub: "Front-end web development (learning internship)" },
    { title: "Tech Trouver Lead", sub: "Led the Tech Trouver event at Anveshan 2k25" },
];

/* the single snaking path — drawn once, measured once */
const PATH_D =
    "M 80 40 C 200 80 320 40 400 120 S 520 260 400 340 S 200 460 320 560 S 560 680 440 780 S 240 900 360 1000";

/* phones: the same route, drawn in a narrow gutter so it never crosses the text */
const PATH_D_MOBILE =
    "M 22 40 C 60 100 70 160 40 240 S 14 400 50 500 S 72 640 36 740 S 18 900 46 1000";

const ROUTE_CHECKPOINTS = [0.2, 0.5, 0.8];

export default function ExperienceRadical() {
    const routeRef = useRef(null);
    const pathRef = useRef(null);
    const tipRef = useRef(null);
    const reduced = useReducedMotion();
    const isDesktop = useIsDesktop();
    const routeD = isDesktop ? PATH_D : PATH_D_MOBILE;
    const [checkpoints, setCheckpoints] = useState([]);

    const { scrollYProgress } = useScroll({
        target: routeRef,
        offset: ["start 0.85", "end 0.15"],
    });

    useEffect(() => {
        const path = pathRef.current;
        if (!path) return;
        const total = path.getTotalLength();
        setCheckpoints(
            ROUTE_CHECKPOINTS.map((progress) => {
                const point = path.getPointAtLength(total * progress);
                return { x: point.x, y: point.y, progress };
            })
        );
        const updateTip = (v) => {
            const pt = path.getPointAtLength(total * v);
            tipRef.current?.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
        };
        updateTip(scrollYProgress.get());
        const unsub = scrollYProgress.on("change", updateTip);
        return unsub;
    }, [scrollYProgress, isDesktop]);

    return (
        <section
            id="experience"
            data-testid="experience"
            className="relative px-5 md:px-10 py-24 md:py-40 overflow-clip"
        >
            <BigWord text="Journey" testid="experience-heading" className="text-[20vw] md:text-[11vw] mb-10 md:mb-16" />

            <div ref={routeRef} className="relative">
                {/* ------- the one line ------- */}
                <svg
                    viewBox={isDesktop ? "0 0 600 1080" : "0 0 90 1080"}
                    className="absolute left-0 top-0 h-full w-auto pointer-events-none block"
                    aria-hidden="true"
                >
                    <defs>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="4" result="b" />
                            <feMerge>
                                <feMergeNode in="b" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>
                    {/* faint full path */}
                    <path d={routeD} fill="none" stroke="var(--line)" strokeWidth="2" />
                    {/* drawn path */}
                    <motion.path
                        ref={pathRef}
                        d={routeD}
                        fill="none"
                        stroke="var(--volt)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        filter="url(#glow)"
                        style={{ pathLength: scrollYProgress }}
                    />
                    {checkpoints.map((point) => (
                        <RoutePoint key={point.progress} point={point} progress={scrollYProgress} />
                    ))}
                    <g
                        ref={tipRef}
                        transform={`translate(${isDesktop ? 80 : 22} 40)`}
                        aria-hidden="true"
                    >
                        {!reduced && (
                            <motion.circle
                                cx="0"
                                cy="0"
                                r="7"
                                fill="none"
                                stroke="var(--volt)"
                                strokeWidth="1.5"
                                animate={{ r: [7, 18], opacity: [0.5, 0] }}
                                transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
                            />
                        )}
                        <circle
                            cx="0"
                            cy="0"
                            r="7"
                            fill="var(--paper)"
                            stroke="var(--volt)"
                            strokeWidth="2"
                        />
                        <circle cx="0" cy="0" r="3.5" fill="var(--volt)" />
                        <circle cx="-1.2" cy="-1.2" r="1.1" fill="white" opacity="0.9" />
                    </g>
                </svg>

                {/* ------- milestones ------- */}
                <div className="relative pl-[30%] md:pl-[38%] space-y-16 md:space-y-24">
                    {ROLES.map((r, i) => (
                        <Milestone
                            key={r.org}
                            r={r}
                            i={i}
                            progress={scrollYProgress}
                            checkpoint={ROUTE_CHECKPOINTS[i]}
                            reduced={reduced}
                        />
                    ))}
                </div>
            </div>

            {/* ------- recognition ------- */}
            <div className="mt-20 md:mt-32">
                <BigWord
                    text="Recognition"
                    testid="recognition-heading"
                    className="text-[13vw] md:text-[7vw] mb-8 md:mb-12"
                />
                <RecogStack />
            </div>
        </section>
    );
}

function RoutePoint({ point, progress }) {
    const reveal = useTransform(
        progress,
        [Math.max(point.progress - 0.025, 0), point.progress],
        [0, 1]
    );
    const scale = useTransform(
        progress,
        [Math.max(point.progress - 0.025, 0), point.progress],
        [0.4, 1]
    );

    return (
        <motion.circle
            cx={point.x}
            cy={point.y}
            r="10"
            fill="var(--paper)"
            stroke="var(--volt)"
            strokeWidth="3"
            style={{ opacity: reveal, scale, transformBox: "fill-box", transformOrigin: "center" }}
        />
    );
}

/* ---------- Recognition: a sticky stacking-card deck ----------
   Each card pins to the top while the next one slides over it; the cards underneath
   shrink back a little but keep their title strip visible, so nothing is ever hidden. */

const SKIN = [
    { card: "bg-ink text-paper", rule: "border-white/15", accent: "#8a94ff" },
    { card: "bg-volt text-white", rule: "border-white/20", accent: "#ffffff" },
    { card: "bg-mute text-ink border border-line", rule: "border-ink/10", accent: "#2e2eff" },
    { card: "bg-ink text-paper", rule: "border-white/15", accent: "#8a94ff" },
    { card: "bg-volt text-white", rule: "border-white/20", accent: "#ffffff" },
];

/* "has this been scrolled to (or past)?" checked on every scroll, so a fast jump or a
   refresh halfway down the page can never leave a card's content unrevealed */
function useSeen(ref, always = false) {
    const [seen, setSeen] = useState(always);
    useEffect(() => {
        if (seen || always) return undefined;
        const check = () => {
            const el = ref.current;
            if (el && el.getBoundingClientRect().top < window.innerHeight * 1.15) setSeen(true);
        };
        check();
        window.addEventListener("scroll", check, { passive: true });
        window.addEventListener("resize", check);
        return () => {
            window.removeEventListener("scroll", check);
            window.removeEventListener("resize", check);
        };
    }, [seen, always, ref]);
    return seen || always;
}

const POP = { transformBox: "fill-box", transformOrigin: "center" };

/* 1. Deep Learning Specialization: a small neural network with one lit route */
const NN_NODES = [3, 4, 4, 2].map((n, l) =>
    Array.from({ length: n }, (_, k) => ({ x: 40 + l * 80, y: (240 / (n + 1)) * (k + 1), l, k }))
);
const NN_EDGES = [];
NN_NODES.slice(0, -1).forEach((layer, l) =>
    layer.forEach((a) => NN_NODES[l + 1].forEach((b) => NN_EDGES.push({ a, b, l })))
);
const NN_PATH = [1, 2, 1, 0].map((k, l) => NN_NODES[l][k]);

function NetViz({ on, accent }) {
    return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
            {NN_EDGES.map(({ a, b, l }, k) => (
                <motion.line
                    key={k} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                    stroke="currentColor" strokeWidth="1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={on ? { pathLength: 1, opacity: 0.25 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + l * 0.25 + (k % 5) * 0.03 }}
                />
            ))}
            {NN_PATH.slice(0, -1).map((a, k) => {
                const b = NN_PATH[k + 1];
                return (
                    <motion.line
                        key={`f${k}`} className="viz-flow"
                        x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                        stroke={accent} strokeWidth="2.6" strokeLinecap="round"
                        initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : {}}
                        transition={{ duration: 0.5, delay: 1.3 + k * 0.2 }}
                    />
                );
            })}
            {NN_NODES.flat().map((p) => {
                const lit = NN_PATH.includes(p);
                return (
                    <motion.circle
                        key={`${p.l}-${p.k}`} cx={p.x} cy={p.y} r={lit ? 8 : 6}
                        fill={lit ? accent : "currentColor"} style={POP}
                        initial={{ scale: 0 }} animate={on ? { scale: 1 } : {}}
                        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.2 + p.l * 0.2 }}
                    />
                );
            })}
        </svg>
    );
}

/* 2. Google Agentic AI Program: a root agent with orbiting agents and travelling messages */
const AGENTS = Array.from({ length: 5 }, (_, k) => {
    const a = (k / 5) * Math.PI * 2 - Math.PI / 2;
    return { x: 160 + 88 * Math.cos(a), y: 120 + 88 * Math.sin(a) };
});

function AgentsViz({ on, accent }) {
    return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
            <circle cx="160" cy="120" r="88" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="3 6" />
            <g className={on ? "viz-orbit" : undefined}>
                {AGENTS.map((s, k) => (
                    <line key={`l${k}`} x1="160" y1="120" x2={s.x} y2={s.y} stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
                ))}
                {AGENTS.map((s, k) => (
                    <motion.circle
                        key={`n${k}`} cx={s.x} cy={s.y} r="10" fill={accent} style={POP}
                        initial={{ scale: 0 }} animate={on ? { scale: 1 } : {}}
                        transition={{ type: "spring", stiffness: 240, damping: 14, delay: 0.3 + k * 0.1 }}
                    />
                ))}
                {AGENTS.map((s, k) => (
                    <motion.circle
                        key={`p${k}`} r="3.6" fill="currentColor" cx="160" cy="120" initial={{ opacity: 0 }}
                        animate={on ? { cx: [160, s.x], cy: [120, s.y], opacity: [0, 1, 0] } : {}}
                        transition={{ duration: 1.8, repeat: Infinity, delay: 1 + k * 0.35, ease: "easeInOut" }}
                    />
                ))}
            </g>
            <motion.circle
                cx="160" cy="120" r="22" fill="currentColor" style={POP}
                initial={{ scale: 0 }} animate={on ? { scale: 1 } : {}}
                transition={{ type: "spring", stiffness: 220, damping: 14 }}
            />
            <motion.circle
                cx="160" cy="120" r="22" fill="none" stroke={accent} strokeWidth="2" initial={{ opacity: 0 }}
                animate={on ? { r: [22, 40], opacity: [0.9, 0] } : {}}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
            />
        </svg>
    );
}

/* 3. DSA in C++: a binary tree being traversed (pre-order) */
const TREE = [
    { x: 160, y: 40 }, { x: 90, y: 105 }, { x: 50, y: 175 }, { x: 130, y: 175 },
    { x: 230, y: 105 }, { x: 190, y: 175 }, { x: 270, y: 175 },
];
const TREE_EDGES = [[0, 1], [1, 2], [1, 3], [0, 4], [4, 5], [4, 6]];

function TreeViz({ on, accent }) {
    return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
            {TREE_EDGES.map(([a, b], k) => (
                <motion.line
                    key={k} x1={TREE[a].x} y1={TREE[a].y} x2={TREE[b].x} y2={TREE[b].y}
                    stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.8"
                    initial={{ pathLength: 0 }} animate={on ? { pathLength: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + k * 0.12 }}
                />
            ))}
            {TREE.map((p, k) => (
                <g key={k}>
                    <motion.circle
                        cx={p.x} cy={p.y} r="14" fill="currentColor" style={POP}
                        initial={{ scale: 0 }} animate={on ? { scale: 1 } : {}}
                        transition={{ type: "spring", stiffness: 240, damping: 15, delay: 0.15 + k * 0.1 }}
                    />
                    <motion.circle
                        cx={p.x} cy={p.y} r="14" fill={accent} style={POP} initial={{ opacity: 0 }}
                        animate={on ? { opacity: [0, 0, 1, 0, 0], scale: [1, 1, 1.35, 1, 1] } : {}}
                        transition={{ duration: 5.6, repeat: Infinity, delay: 1.6, ease: "easeInOut", times: [0, k / 7, (k + 0.5) / 7, (k + 1) / 7, 1] }}
                    />
                </g>
            ))}
        </svg>
    );
}

/* 4. AICTE Virtual Internship (front-end): a page wireframe that builds itself */
const BLOCKS = [
    { x: 34, y: 66, w: 252, h: 16 }, { x: 34, y: 94, w: 160, h: 62 }, { x: 206, y: 94, w: 80, h: 62 },
    { x: 34, y: 168, w: 78, h: 42 }, { x: 121, y: 168, w: 78, h: 42 }, { x: 208, y: 168, w: 78, h: 42 },
];

function BrowserViz({ on, accent }) {
    return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
            <motion.rect
                x="20" y="22" width="280" height="198" rx="12" fill="none" stroke="currentColor" strokeWidth="1.6"
                initial={{ pathLength: 0 }} animate={on ? { pathLength: 1 } : {}} transition={{ duration: 1 }}
            />
            <line x1="20" y1="50" x2="300" y2="50" stroke="currentColor" strokeOpacity="0.3" />
            {[36, 50, 64].map((cx) => <circle key={cx} cx={cx} cy="36" r="4" fill="currentColor" fillOpacity="0.5" />)}
            {BLOCKS.map((b, k) => (
                <motion.rect
                    key={k} x={b.x} y={b.y} height={b.h} rx="5"
                    fill={k === 1 ? accent : "currentColor"} fillOpacity={k === 1 ? 0.95 : 0.22}
                    initial={{ width: 0 }} animate={on ? { width: b.w } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + k * 0.15, ease: [0.22, 1, 0.36, 1] }}
                />
            ))}
            <motion.path
                d="M0 0 L0 15 L4.5 11.5 L7.5 18 L10 17 L7 10.5 L12.5 10.5 Z" fill="currentColor"
                initial={{ opacity: 0 }}
                animate={on ? { opacity: 1, x: [60, 230, 130, 60], y: [100, 120, 185, 100] } : {}}
                transition={{ duration: 7, repeat: Infinity, delay: 1.8, ease: "easeInOut", opacity: { duration: 0.4, delay: 1.8 } }}
            />
        </svg>
    );
}

/* 5. Tech Trouver Lead: an event broadcasting outwards to a crowd of attendees */
const CROWD = Array.from({ length: 10 }, (_, k) => {
    const a = (k / 10) * Math.PI * 2;
    return { x: 160 + 104 * Math.cos(a), y: 120 + 104 * Math.sin(a) };
});

function RingsViz({ on, accent }) {
    return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
            {[0, 1, 2].map((k) => (
                <motion.circle
                    key={k} cx="160" cy="120" r="20" fill="none" stroke={accent} strokeWidth="2" initial={{ opacity: 0 }}
                    animate={on ? { r: [20, 100], opacity: [0.8, 0] } : {}}
                    transition={{ duration: 3.2, repeat: Infinity, delay: k * 1.05, ease: "easeOut" }}
                />
            ))}
            <motion.circle
                cx="160" cy="120" r="16" fill={accent} style={POP}
                initial={{ scale: 0 }} animate={on ? { scale: 1 } : {}}
                transition={{ type: "spring", stiffness: 220, damping: 14 }}
            />
            {CROWD.map((d, k) => (
                <motion.circle
                    key={k} cx={d.x} cy={d.y} r="5" fill="currentColor" initial={{ opacity: 0.25 }}
                    animate={on ? { opacity: [0.25, 1, 0.25] } : {}}
                    transition={{ duration: 3.2, repeat: Infinity, delay: k * 0.32 }}
                />
            ))}
        </svg>
    );
}

const VIZ = [NetViz, AgentsViz, TreeViz, BrowserViz, RingsViz];

/* title/subtitle lines that rise out of a mask */
function Lines({ lines, on, instant }) {
    return lines.map((t, k) => (
        <span key={t} className="block overflow-hidden pb-1">
            <motion.span
                className="block"
                initial={instant ? false : { y: "110%" }}
                animate={on ? { y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.15 + k * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
                {t}
            </motion.span>
        </span>
    ));
}

function StackCard({ r, i, n, progress, tab, top0, cardH }) {
    const reduced = useReducedMotion();
    const wrapRef = useRef(null);
    const seen = useSeen(wrapRef, reduced);
    const skin = SKIN[i];
    const Viz = VIZ[i];

    // every card shrinks one step each time another card slides over it
    const steps = Math.max(n - i, 2);
    const input = i < n - 1 ? Array.from({ length: steps }, (_, k) => (i + k) / (n - 1)) : [0, 1];
    const output = i < n - 1 ? Array.from({ length: steps }, (_, k) => 1 - 0.05 * k) : [1, 1];
    const scale = useTransform(progress, input, output);

    return (
        <div ref={wrapRef} className="sticky top-0 h-svh flex items-start justify-center">
            <motion.article
                data-testid={`recog-${i}`}
                style={{ scale: reduced ? 1 : scale, top: top0 + i * tab, height: cardH, transformOrigin: "50% 0%" }}
                className={`relative w-full max-w-6xl overflow-hidden rounded-3xl md:rounded-[36px] shadow-[0_-14px_40px_rgba(0,0,0,0.14)] will-change-transform ${skin.card}`}
            >
                <header style={{ height: tab }} className={`flex items-center justify-between gap-4 px-6 md:px-10 border-b ${skin.rule}`}>
                    <h3 className="font-display font-bold uppercase tracking-tightest leading-none text-base md:text-2xl truncate">
                        {r.title}
                    </h3>
                    <Asterisk className="w-4 h-4 md:w-5 md:h-5 shrink-0 spin-slow" />
                </header>
                <div
                    style={{ height: `calc(100% - ${tab}px)` }}
                    className="grid md:grid-cols-[1.05fr_1fr] gap-3 md:gap-8 items-center px-6 md:px-10 py-4 md:py-6"
                >
                    <div className="font-display font-bold tracking-tightest leading-[1.05] text-[1.7rem] md:text-5xl">
                        <Lines lines={r.sub.split(" · ")} on={seen} instant={reduced} />
                    </div>
                    <div className="min-h-0 h-full max-h-[170px] md:max-h-[340px] flex items-center justify-center">
                        <Viz on={seen} accent={skin.accent} />
                    </div>
                </div>
            </motion.article>
        </div>
    );
}

function RecogStack() {
    const ref = useRef(null);
    const isDesktop = useIsDesktop();
    const n = RECOG.length;
    const tab = isDesktop ? 56 : 44;
    const top0 = isDesktop ? 92 : 76;
    const topLast = top0 + (n - 1) * tab;
    const cardH = `min(660px, max(${isDesktop ? 420 : 340}px, calc(100svh - ${topLast + 28}px)))`;
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
    return (
        <div ref={ref} className="relative">
            {RECOG.map((r, i) => (
                <StackCard key={r.title} r={r} i={i} n={n} progress={scrollYProgress} tab={tab} top0={top0} cardH={cardH} />
            ))}
        </div>
    );
}

function Milestone({ r, i, progress, checkpoint, reduced }) {
    const reveal = useTransform(
        progress,
        [checkpoint, Math.min(checkpoint + 0.08, 1)],
        [0, 1]
    );
    const rise = useTransform(
        progress,
        [checkpoint, Math.min(checkpoint + 0.08, 1)],
        [24, 0]
    );
    const nodeScale = useTransform(
        progress,
        [Math.max(checkpoint - 0.025, 0), checkpoint],
        [0, 1]
    );

    return (
        <motion.div
            data-testid={`experience-row-${i}`}
            style={{ opacity: reduced ? 1 : reveal, y: reduced ? 0 : rise }}
            className="group relative"
        >
            {/* ghost year behind */}
            <span
                aria-hidden="true"
                className="absolute -top-8 right-0 font-display font-extrabold uppercase leading-none text-[20vw] md:text-[8vw] text-ink/[0.06] select-none pointer-events-none"
            >
                {r.ghost}
            </span>

            {/* node on the line */}
            <motion.span
                aria-hidden="true"
                style={{
                    opacity: reduced ? 1 : nodeScale,
                    scale: reduced ? 1 : nodeScale,
                }}
                className="absolute -left-[38%] top-2 hidden md:block w-3 h-3 rounded-full bg-volt shadow-[0_0_16px_rgba(46,46,255,0.7)]"
            />

            <div className="border-t border-line pt-6 md:pt-8 grid grid-cols-12 gap-2 md:gap-6 items-baseline">
                <span className="col-span-12 md:col-span-3 font-mono text-[10px] md:text-xs tracking-[0.18em] uppercase text-dim">
                    {r.years}
                </span>
                <h3 className="col-span-12 md:col-span-5 font-display font-bold uppercase tracking-tightest text-2xl md:text-5xl leading-none transition-transform duration-500 group-hover:translate-x-2">
                    {r.role}
                </h3>
                <p className="col-span-9 md:col-span-3 font-body text-sm text-ink/60">
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink block mb-1">
                        {r.org}
                    </span>
                    {r.note}
                </p>
            </div>
        </motion.div>
    );
}
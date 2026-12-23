import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion, useInView } from "framer-motion";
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

export default function ExperienceRadical() {
    const sectionRef = useRef(null);
    const pathRef = useRef(null);
    const reduced = useReducedMotion();
    const isDesktop = useIsDesktop();
    const routeD = isDesktop ? PATH_D : PATH_D_MOBILE;
    const [len, setLen] = useState(0);
    const [tip, setTip] = useState({ x: 80, y: 40 });

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start 0.8", "end 0.6"],
    });

    /* draw the line */
    const dash = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const smoothDash = useSpring(dash, { stiffness: 50, damping: 18 });

    /* pen tip follows the drawn length */
    useEffect(() => {
        const path = pathRef.current;
        if (!path) return;
        const total = path.getTotalLength();
        setLen(total);
        const unsub = smoothDash.on("change", (v) => {
            const pt = path.getPointAtLength(total * v);
            setTip({ x: pt.x, y: pt.y });
        });
        return unsub;
    }, [smoothDash, isDesktop]);

    return (
        <section
            id="experience"
            data-testid="experience"
            ref={sectionRef}
            className="relative px-5 md:px-10 py-24 md:py-40 overflow-hidden"
        >
            <BigWord text="Journey" testid="experience-heading" className="text-[20vw] md:text-[11vw] mb-10 md:mb-16" />

            <div className="relative">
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
                        style={{ pathLength: smoothDash }}
                    />
                    {/* pen tip */}
                    {len > 0 && !reduced && (
                        <motion.circle
                            cx={tip.x}
                            cy={tip.y}
                            r="6"
                            fill="var(--volt)"
                            filter="url(#glow)"
                            animate={{ scale: [1, 1.4, 1] }}
                            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                        />
                    )}
                </svg>

                {/* ------- milestones ------- */}
                <div className="relative pl-[30%] md:pl-[38%] space-y-16 md:space-y-24">
                    {ROLES.map((r, i) => (
                        <Milestone key={r.org} r={r} i={i} />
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
                <RecogGrid />
            </div>
        </section>
    );
}

/* recognition cards reveal + rise as they scroll through the viewport
   (scroll-linked, not one-shot) so the band feels alive while scrolling */
function RecogGrid() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "start 0.55"],
    });
    return (
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-line border border-line">
            {RECOG.map((r, i) => (
                <RecogCard key={r.title} r={r} i={i} progress={scrollYProgress} />
            ))}
        </div>
    );
}

function RecogCard({ r, i, progress }) {
    // keep every card's full reveal inside progress [0,1] so it always
    // completes even on a fast scroll
    const start = i * 0.1;
    const end = start + 0.45;
    const opacity = useTransform(progress, [start, end], [0, 1]);
    const y = useTransform(progress, [start, end], [64, 0]);
    const blur = useTransform(progress, [start, end], ["blur(10px)", "blur(0px)"]);
    const rotateX = useTransform(progress, [start, end], [28, 0]);
    const scale = useTransform(progress, [start, end], [0.9, 1]);
    const rotate = useTransform(progress, [start, end], [i % 2 === 0 ? -2 : 2, 0]);
    return (
        <motion.div
            data-testid={`recog-${i}`}
            style={{ opacity, y, filter: blur, rotateX, scale, rotate, transformPerspective: 800 }}
            className="group bg-paper p-7 md:p-8 transition-colors duration-500 hover:bg-ink hover:text-paper will-change-transform"
        >
            <Asterisk className="w-3.5 h-3.5 text-volt mb-5 spin-slow" />
            <p className="font-display font-bold uppercase tracking-tightest text-lg md:text-xl leading-tight">
                {r.title}
            </p>
            <p className="mt-2 font-mono text-[9px] md:text-[10px] tracking-[0.16em] uppercase text-dim group-hover:text-paper/60">
                {r.sub}
            </p>
        </motion.div>
    );
}

function Milestone({ r, i }) {
    // time-based, plays once when the row is in view and then stays revealed,
    // so a row can never be left half-blurred as you scroll past
    const ref = useRef(null);
    const seen = useInView(ref, { once: true, amount: 0.25 });

    return (
        <motion.div
            ref={ref}
            data-testid={`experience-row-${i}`}
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={seen ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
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
                initial={{ scale: 0 }}
                animate={seen ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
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

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import CountUp from "./CountUp";

const TEXT = [
    { t: "I" },
    { t: "build" },
    { t: "systems" },
    { t: "that" },
    { t: "learn", accent: true },
    { t: "—" },
    { t: "agents" },
    { t: "that" },
    { t: "act," },
    { t: "pipelines" },
    { t: "that" },
    { t: "publish," },
    { t: "and" },
    { t: "models" },
    { t: "that" },
    { t: "read" },
    { t: "the" },
    { t: "fine", accent: true },
    { t: "print.", accent: true },
];

const STATS = [
    { v: 9.09, dec: 2, label: "CGPA — Computer Engineering" },
    { v: 33, label: "Public repos on GitHub" },
    { v: 4, pad: 2, label: "Agents per ByteBrief pipeline" },
    { v: 2, pad: 2, label: "AI certifications & programs" },
];

function Word({ progress, range, children, accent }) {
    const opacity = useTransform(progress, range, [0.06, 1]);
    const blur = useTransform(progress, range, ["blur(12px)", "blur(0px)"]);
    const y = useTransform(progress, range, [12, 0]);
    return (
        <motion.span
            style={{ opacity, filter: blur, y }}
            className={
                accent
                    ? "inline-block font-serifaccent italic tracking-normal will-change-transform"
                    : "inline-block will-change-transform"
            }
        >
            {children} 
        </motion.span>
    );
}

export default function About() {
    const pinRef = useRef(null);
    const statsRef = useRef(null);
    const statsInView = useInView(statsRef, { once: true, amount: 0.3 });

    // pinned: the screen holds until the whole sentence regenerates
    const { scrollYProgress } = useScroll({
        target: pinRef,
        offset: ["start start", "end end"],
    });
    const manifestoProgress = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
    const bodyOpacity = useTransform(scrollYProgress, [0.8, 0.92], [0, 1]);
    const bodyY = useTransform(scrollYProgress, [0.8, 0.92], [24, 0]);
    const hintOpacity = useTransform(scrollYProgress, [0, 0.08, 0.5, 0.7], [0, 1, 1, 0]);

    return (
        <section id="about" data-testid="about">
            <div ref={pinRef} className="relative h-[240vh]">
                <div className="sticky top-0 h-screen flex flex-col justify-center px-5 md:px-10 overflow-hidden">
                    <div className="flex items-center gap-4 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-10 md:mb-16">
                        <span className="text-volt">01</span>
                        <span className="h-px flex-1 bg-line" />
                        <span>About</span>
                    </div>

                    <p
                        data-testid="about-manifesto"
                        className="font-display font-bold tracking-tightest text-3xl sm:text-5xl md:text-7xl leading-[1.08] max-w-6xl"
                    >
                        {TEXT.map((w, i) => (
                            <Word
                                key={i}
                                progress={manifestoProgress}
                                range={[i / TEXT.length, (i + 1) / TEXT.length]}
                                accent={w.accent}
                            >
                                {w.t}
                            </Word>
                        ))}
                    </p>

                    <motion.p
                        data-testid="about-body"
                        style={{ opacity: bodyOpacity, y: bodyY }}
                        className="mt-10 md:mt-14 max-w-xl font-body text-sm md:text-base leading-relaxed text-ink/70"
                    >
                        Surat-based, graduating 2027 — but shipping like a professional.
                        Multi-agent orchestration on Google ADK and CrewAI, FastAPI
                        backends with JWT auth, and the discipline to test on real
                        contracts.
                    </motion.p>

                    <motion.span
                        style={{ opacity: hintOpacity }}
                        className="absolute bottom-8 left-5 md:left-10 font-mono text-[9px] md:text-[11px] tracking-[0.2em] uppercase text-dim"
                    >
                        Hold — the sentence is forming
                        <span className="drift-down inline-block ml-2">↓</span>
                    </motion.span>
                </div>
            </div>

            <div className="px-5 md:px-10 pb-24 md:pb-40" ref={statsRef}>
                <div
                    data-testid="about-stats"
                    className="grid grid-cols-2 md:grid-cols-4 border-t border-line"
                >
                    {STATS.map((s, i) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 24 }}
                            animate={statsInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                                duration: 0.7,
                                delay: i * 0.1,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="py-8 md:py-10 pr-6 border-b md:border-b-0 md:border-r border-line last:border-r-0 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0"
                        >
                            <p className="font-display font-extrabold tracking-tightest text-4xl md:text-6xl tabular-nums">
                                <CountUp
                                    to={s.v}
                                    decimals={s.dec || 0}
                                    pad={s.pad || 0}
                                    testid={`stat-${i}`}
                                />
                            </p>
                            <p className="mt-2 font-mono text-[9px] md:text-[10px] tracking-[0.18em] uppercase text-dim">
                                {s.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
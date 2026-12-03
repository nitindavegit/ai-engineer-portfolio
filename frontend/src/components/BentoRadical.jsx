import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValue, useMotionTemplate, useReducedMotion } from "framer-motion";
import BigWord from "./BigWord";
import Asterisk from "./Asterisk";

/* ---------- data ---------- */
const CARDS = [
    {
        n: "01",
        title: "Multi-Agent Systems",
        desc: "Root-orchestrator patterns, agents as tools, shared session state — ADK and CrewAI pipelines that actually complete.",
        tags: "Google ADK · CrewAI · Tool Calling",
        stat: ["04", "agents shipped"],
    },
    {
        n: "02",
        title: "LLM Applications",
        desc: "Prompt engineering, structured JSON output and grounded follow-up Q&A over real documents.",
        tags: "Gemini 2.5 · Prompt Engineering",
        stat: ["2.5", "gemini in prod"],
    },
    {
        n: "03",
        title: "Backend Engineering",
        desc: "FastAPI services with JWT auth, SQLAlchemy models and Alembic migrations.",
        tags: "FastAPI · PostgreSQL · JWT",
        stat: ["42ms", "p95 response"],
    },
    {
        n: "04",
        title: "Deep Learning",
        desc: "TensorFlow through CNNs, RNN/LSTMs and transformers — full DL Specialization.",
        tags: "TensorFlow · CNN · Transformers",
        stat: ["05", "dl courses"],
    },
    {
        n: "05",
        title: "Frontend & Mobile",
        desc: "React dashboards and Flutter apps that make the AI feel friendly.",
        tags: "React · Flutter · Dart",
        stat: ["03", "apps shipped"],
    },
];

/* ---------- one tilted card ---------- */
function DeckCard({ c, i, active, progress }) {
    /* each card reveals as scroll reaches it: rotate + scale + rise */
    const start = i * 0.12;
    const cardProgress = useTransform(progress, [start, start + 0.25], [0, 1]);
    const cardY = useTransform(cardProgress, [0, 1], [120, i % 2 === 0 ? -8 : 8]);
    const cardRotate = useTransform(cardProgress, [0, 1], [8, 0]);
    const cardScale = useTransform(cardProgress, [0, 1], [0.85, 1]);
    const cardOpacity = useTransform(cardProgress, [0, 0.4, 1], [0, 1, 1]);

    return (
        <motion.div
            data-testid={`orbit-card-${i}`}
            whileHover={active ? { y: -14 } : {}}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className={`relative w-[72vw] md:w-[30vw] shrink-0 border bg-paper p-6 md:p-8 flex flex-col justify-between min-h-[46vh] md:min-h-[50vh] will-change-transform ${
                active ? "border-ink shadow-[0_40px_80px_-30px_rgba(5,5,5,0.35)] z-10" : "border-line z-0"
            }`}
            style={{
                y: cardY,
                rotate: cardRotate,
                scale: cardScale,
                opacity: cardOpacity,
                transformStyle: "preserve-3d",
            }}
        >
            <div className="flex items-start justify-between gap-4">
                <span className={`font-mono text-[10px] tracking-[0.2em] ${active ? "text-volt" : "text-dim"}`}>
                    /{c.n}
                </span>
                <Asterisk className={`w-4 h-4 ${active ? "text-volt spin-slow" : "text-line"}`} />
            </div>

            <div className="mt-8 md:mt-12">
                <p className="font-display font-extrabold leading-none text-[18vw] md:text-[6vw] text-ink/10 select-none">
                    {c.stat[0]}
                </p>
                <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-dim -mt-2 mb-6">
                    {c.stat[1]}
                </p>
                <h3 className="font-display font-bold uppercase tracking-tightest text-2xl md:text-3xl leading-[0.95]">
                    {c.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-ink/60">
                    {c.desc}
                </p>
                <p className="mt-4 font-mono text-[9px] tracking-[0.18em] uppercase text-dim">
                    {c.tags}
                </p>
            </div>
        </motion.div>
    );
}

/* ---------- main section ---------- */
export default function BentoRadical() {
    const pinRef = useRef(null);
    const trackRef = useRef(null);
    const reduced = useReducedMotion();
    const [dist, setDist] = useState(0);

    /* scroll drives the horizontal drift */
    const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
    const drift = useTransform(scrollYProgress, [0, 1], [0, -dist]);
    const smoothDrift = useSpring(drift, { stiffness: 60, damping: 20 });

    /* mouse drives the 3D tilt */
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 });
    const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });
    const transform = useMotionTemplate`perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    useEffect(() => {
        const measure = () => {
            const track = trackRef.current;
            if (!track) return;
            setDist(Math.max(0, track.scrollWidth - window.innerWidth + 120));
        };
        measure();
        const t = setTimeout(measure, 700);
        window.addEventListener("resize", measure);
        return () => { window.removeEventListener("resize", measure); clearTimeout(t); };
    }, []);

    const onMove = (e) => {
        if (reduced) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
    };

    /* center-ish index for "active" styling while drifting */
    const [centerIdx, setCenterIdx] = useState(0);
    useEffect(() => {
        const unsub = smoothDrift.on("change", (v) => {
            const total = dist || 1;
            const ratio = Math.abs(v) / total;
            setCenterIdx(Math.min(CARDS.length - 1, Math.round(ratio * (CARDS.length - 1))));
        });
        return unsub;
    }, [smoothDrift, dist]);

    return (
        <section
            id="capabilities"
            data-testid="capabilities"
            ref={pinRef}
            className="relative h-[380vh]"
        >
            <div
                className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden"
                onMouseMove={onMove}
                onMouseLeave={() => { mx.set(0); my.set(0); }}
            >
                {/* header */}
                <div className="flex items-center gap-4 px-5 md:px-10 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-4 md:mb-6">
                    <span className="text-volt">04</span>
                    <span className="h-px flex-1 bg-line" />
                    <span>Capabilities</span>
                    <span className="hidden md:inline">tilt + scroll →</span>
                </div>
                <div className="px-5 md:px-10 mb-6 md:mb-8">
                    <BigWord text="Stack" testid="bento-heading" className="text-[16vw] md:text-[9vw]" />
                </div>

                {/* the 3D stage — tilt on outer wrapper, drift on inner track (framer-motion
                    drops shortcut props like `x` when a raw `transform` string is present) */}
                <motion.div style={{ transform }} className="will-change-transform">
                    <motion.div
                        ref={trackRef}
                        style={{ x: smoothDrift }}
                        className="relative flex gap-5 md:gap-6 pl-5 md:pl-10 will-change-transform"
                        data-testid="orbit-stage"
                    >
                        {CARDS.map((c, i) => (
                            <DeckCard
                                key={c.n}
                                c={c}
                                i={i}
                                active={i === centerIdx}
                                progress={scrollYProgress}
                            />
                        ))}
                        <div className="shrink-0 w-[20vw]" />
                    </motion.div>
                </motion.div>

                {/* progress hairline */}
                <div className="mx-5 md:mx-10 mt-8 md:mt-10 h-px bg-line relative overflow-hidden">
                    <motion.div style={{ scaleX: scrollYProgress }} className="absolute inset-0 bg-volt origin-left" />
                </div>
            </div>
        </section>
    );
}

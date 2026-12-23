import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import BigWord from "./BigWord";

function AgentGraph() {
    const nodes = [
        { t: "0%", l: "45%" },
        { t: "32%", l: "0%" },
        { t: "32%", l: "90%" },
        { t: "68%", l: "20%" },
        { t: "68%", l: "72%" },
    ];
    const links = [
        { t: "14%", l: "8%", w: "42%", r: "17deg" },
        { t: "14%", l: "50%", w: "42%", r: "-17deg" },
        { t: "48%", l: "6%", w: "20%", r: "32deg" },
        { t: "48%", l: "76%", w: "20%", r: "-32deg" },
        { t: "82%", l: "24%", w: "50%", r: "0deg" },
    ];
    return (
        <div className="relative w-20 h-14 text-current" aria-hidden="true">
            {links.map((l, i) => (
                <span
                    key={i}
                    className="absolute h-px bg-current opacity-30"
                    style={{
                        top: l.t,
                        left: l.l,
                        width: l.w,
                        transform: `rotate(${l.r})`,
                        transformOrigin: "left center",
                    }}
                />
            ))}
            {nodes.map((n, i) => (
                <span
                    key={i}
                    className="absolute w-1.5 h-1.5 rounded-full bg-current pulse-dot"
                    style={{ top: n.t, left: n.l, animationDelay: `${i * 0.35}s` }}
                />
            ))}
        </div>
    );
}

function Typewriter() {
    const PHRASES = ["prompt → json", "ground → cite", "draft → redline"];
    const [i, setI] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setI((v) => (v + 1) % PHRASES.length), 1700);
        return () => clearInterval(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
        <div
            className="font-mono text-[9px] tracking-[0.14em] text-current flex items-center gap-1.5 h-4 w-28"
            aria-hidden="true"
        >
            <span key={i}>{PHRASES[i]}</span>
            <span className="w-1.5 h-3 bg-current animate-pulse" />
        </div>
    );
}

function ReqLog() {
    const LOGS = ["POST /match — 200 · 42ms", "GET /jobs — 200 · 18ms", "AUTH jwt — ✓ · 12ms"];
    return (
        <div
            className="relative w-28 h-4 font-mono text-[8px] tracking-[0.12em] text-current"
            aria-hidden="true"
        >
            {LOGS.map((l, i) => (
                <span
                    key={l}
                    className="absolute left-0 top-0 whitespace-nowrap logline"
                    style={{ animationDelay: `${i * 1.2}s` }}
                >
                    {l}
                </span>
            ))}
        </div>
    );
}

function LossBars() {
    const bars = [92, 80, 70, 58, 52, 44, 38, 30, 24, 18];
    return (
        <div className="flex items-end gap-[3px] h-12 text-current" aria-hidden="true">
            {bars.map((h, i) => (
                <span
                    key={i}
                    className="w-[3px] bg-current eq-bar"
                    style={{ height: `${h}%`, animationDelay: `${i * 0.16}s` }}
                />
            ))}
        </div>
    );
}

function DeviceShimmer() {
    return (
        <div
            className="relative w-8 h-14 border border-current rounded-md overflow-hidden text-current"
            aria-hidden="true"
        >
            <span className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-[2px] bg-current opacity-40 rounded-full" />
            <span className="absolute inset-x-0 h-5 bg-current opacity-15 sweep-block" />
        </div>
    );
}

const FIGURES = {
    graph: AgentGraph,
    type: Typewriter,
    log: ReqLog,
    bars: LossBars,
    device: DeviceShimmer,
};

const CELLS = [
    {
        n: "01",
        title: "Multi-Agent Systems",
        desc: "Root-orchestrator patterns, agents as tools, shared session state — ADK and CrewAI pipelines that actually complete.",
        tags: "Google ADK · CrewAI · Tool Calling",
        fig: "graph",
    },
    {
        n: "02",
        title: "LLM Applications",
        desc: "Prompt engineering, structured JSON output and grounded follow-up Q&A over real documents.",
        tags: "Gemini 2.5 · Prompt Engineering",
        fig: "type",
    },
    {
        n: "03",
        title: "Backend Engineering",
        desc: "FastAPI services with JWT auth, SQLAlchemy models and Alembic migrations.",
        tags: "FastAPI · PostgreSQL · JWT",
        fig: "log",
    },
    {
        n: "04",
        title: "Deep Learning",
        desc: "TensorFlow through CNNs, RNN/LSTMs and transformers — full DL Specialization.",
        tags: "TensorFlow · CNN · Transformers",
        fig: "bars",
    },
    {
        n: "05",
        title: "Frontend & Mobile",
        desc: "React dashboards and Flutter apps that make the AI feel friendly.",
        tags: "React · Flutter · Dart",
        fig: "device",
    },
];

export default function Bento() {
    const pinRef = useRef(null);
    const trackRef = useRef(null);
    const [dist, setDist] = useState(0);
    const { scrollYProgress } = useScroll({
        target: pinRef,
        offset: ["start start", "end end"],
    });
    const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);

    useEffect(() => {
        const measure = () => {
            const track = trackRef.current;
            if (!track) return;
            setDist(Math.max(0, track.scrollWidth - window.innerWidth + 80));
        };
        measure();
        const t = setTimeout(measure, 700);
        window.addEventListener("resize", measure);
        return () => {
            window.removeEventListener("resize", measure);
            clearTimeout(t);
        };
    }, []);

    return (
        <section
            id="capabilities"
            data-testid="capabilities"
            ref={pinRef}
            className="relative h-[340vh]"
        >
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
                <div className="flex items-center gap-4 px-5 md:px-10 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-5 md:mb-6">
                    <span className="text-volt">04</span>
                    <span className="h-px flex-1 bg-line" />
                    <span>Capabilities</span>
                    <span className="hidden md:inline">scroll →</span>
                </div>

                <div className="px-5 md:px-10 mb-8 md:mb-10">
                    <BigWord
                        text="Stack"
                        testid="bento-heading"
                        className="text-[16vw] md:text-[9vw]"
                    />
                </div>

                <motion.div
                    ref={trackRef}
                    style={{ x }}
                    className="flex gap-4 md:gap-5 pl-5 md:pl-10 will-change-transform"
                    data-testid="stack-track"
                >
                    {CELLS.map((c, i) => {
                        const Fig = FIGURES[c.fig];
                        return (
                            <motion.div
                                key={c.n}
                                data-testid={`capability-cell-${c.n}`}
                                initial={{ opacity: 0, y: 40, rotate: 1.5 }}
                                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.8,
                                    delay: i * 0.05,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="group shrink-0 w-[80vw] md:w-[34vw] min-h-[46vh] md:min-h-[50vh] border border-line bg-paper p-7 md:p-10 flex flex-col justify-between transition-colors duration-500 hover:bg-ink hover:text-paper"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-dim group-hover:text-volt">
                                        /{c.n}
                                    </span>
                                    <div className="text-ink/70 group-hover:text-paper/80 transition-colors duration-500">
                                        <Fig />
                                    </div>
                                </div>
                                <div className="mt-12 md:mt-16">
                                    <h3 className="font-display font-bold uppercase tracking-tightest text-2xl md:text-4xl leading-[0.95]">
                                        {c.title}
                                    </h3>
                                    <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-ink/60 group-hover:text-paper/70">
                                        {c.desc}
                                    </p>
                                    <p className="mt-5 font-mono text-[9px] md:text-[10px] tracking-[0.18em] uppercase text-dim group-hover:text-paper/50">
                                        {c.tags}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                    <div className="shrink-0 w-5 md:w-10" />
                </motion.div>

                <div className="mx-5 md:mx-10 mt-8 md:mt-10 h-px bg-line relative overflow-hidden">
                    <motion.div
                        style={{ scaleX: scrollYProgress }}
                        className="absolute inset-0 bg-volt origin-left"
                    />
                </div>
            </div>
        </section>
    );
}
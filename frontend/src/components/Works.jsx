import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
    {
        id: "clauseiq",
        title: "ClauseIQ",
        desc: "Multi-agent contract review — risk ratings, redlines, exec reports.",
        tags: ["Google ADK", "Gemini 2.5", "Multi-Agent"],
        year: "2026",
        url: "https://github.com/nitindavegit/ClauseIQ",
        img: "https://static.prod-images.emergentagent.com/jobs/4c5c591a-b48f-48c9-b0be-80621eba5742/images/f2d6b1ab3f7698322d54cc94513ab4f16258410f1c0b3c4c293f922b25b75694.jpeg",
    },
    {
        id: "jobwise",
        title: "JobWise",
        desc: "AI hiring — resume parsing, candidate matching, ATS dashboards.",
        tags: ["FastAPI", "React", "PostgreSQL"],
        year: "2026",
        url: "https://github.com/nitindavegit/JobWise",
        img: "https://static.prod-images.emergentagent.com/jobs/4c5c591a-b48f-48c9-b0be-80621eba5742/images/d560b5ca6e397c388c01ae772e375e9f9e11ff6845b77601b3b4af0673aa95f6.jpeg",
    },
    {
        id: "bytebrief",
        title: "ByteBrief",
        desc: "Four agents that find, summarize and publish trending tech news.",
        tags: ["CrewAI", "Gemini", "Serper"],
        year: "2025",
        url: "https://github.com/nitindavegit/CREWAI-X-Agent",
        img: "https://static.prod-images.emergentagent.com/jobs/4c5c591a-b48f-48c9-b0be-80621eba5742/images/9200f97618345ed9e34a04553e03f6e950dc9bbfd5711877c2064071d80129c2.jpeg",
    },
    {
        id: "manimate",
        title: "Manimate",
        desc: "Prompts in, Manim-rendered educational videos out.",
        tags: ["Python", "Manim", "AI Video"],
        year: "2025",
        url: "https://github.com/nitindavegit/manimate-vision-forge",
        img: "https://static.prod-images.emergentagent.com/jobs/4c5c591a-b48f-48c9-b0be-80621eba5742/images/52eff74547d2e85237ed0841fb091e4e5af32896ea02b32e4ffe7584227f1a16.jpeg",
    },
];

function ProjectImage({ p, i }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border border-line mb-6"
        >
            <ParallaxImg src={p.img} alt={p.title} idx={i} />
        </motion.div>
    );
}

function ParallaxImg({ src, alt, idx }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });
    const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
    return (
        <div ref={ref} className="overflow-hidden aspect-[3/2]">
            <motion.img
                src={src}
                alt={alt}
                loading="lazy"
                style={{ y, scale: 1.12 }}
                className="w-full h-full object-cover"
                draggable={false}
            />
        </div>
    );
}

export default function Works() {
    const [active, setActive] = useState(null);
    const [frame, setFrame] = useState(0);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 160, damping: 22, mass: 0.5 });
    const sy = useSpring(y, { stiffness: 160, damping: 22, mass: 0.5 });

    useEffect(() => {
        if (active === null) return;
        setFrame(0);
        const id = setInterval(() => setFrame((f) => (f + 1) % 2), 850);
        return () => clearInterval(id);
    }, [active]);

    return (
        <section
            id="works"
            data-testid="works"
            className="px-5 md:px-10 py-24 md:py-40"
            onMouseMove={(e) => {
                x.set(e.clientX);
                y.set(e.clientY);
            }}
        >
            <div className="flex items-center gap-4 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-10 md:mb-16">
                <span>02</span>
                <span className="h-px flex-1 bg-line" />
                <span>Selected work — 2025/26</span>
            </div>

            <div className="border-b border-line">
                {PROJECTS.map((p, i) => (
                    <div key={p.id}>
                        <ProjectImage p={p} i={i} />
                        <motion.a
                            href={p.url}
                            target="_blank"
                            rel="noreferrer"
                            data-testid={`work-row-${p.id}`}
                            className="work-row group relative flex items-center gap-4 md:gap-10 border-t border-line py-7 md:py-12 px-2 md:px-4 -mx-2 md:-mx-4"
                            onMouseEnter={() => setActive(i)}
                            onMouseLeave={() => setActive(null)}
                        >
                            <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-dim group-hover:text-current">
                                0{i + 1}
                            </span>
                            <h3 className="font-display font-extrabold uppercase tracking-tightest leading-none text-[10.5vw] md:text-[6.2vw] flex-1 transition-transform duration-500 group-hover:translate-x-3 md:group-hover:translate-x-6">
                                {p.title}
                            </h3>
                            <div className="hidden md:flex flex-col items-end gap-2 w-64">
                                <p className="text-right font-body text-sm text-ink/60 group-hover:text-current/80 max-w-64">
                                    {p.desc}
                                </p>
                                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-dim">
                                    {p.tags.join(" · ")}
                                </p>
                            </div>
                            <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-dim">
                                {p.year}
                            </span>
                            <ArrowUpRight
                                className="hidden md:block w-7 h-7 shrink-0 opacity-0 -translate-x-2 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
                                strokeWidth={1.5}
                            />
                        </motion.a>
                    </div>
                ))}
            </div>

            {/* floating preview — desktop only, flipbook frames like a gif */}
            <motion.div
                data-testid="works-preview"
                className="hidden lg:block fixed top-0 left-0 z-30 pointer-events-none"
                style={{ x: sx, y: sy }}
            >
                <motion.div
                    animate={{
                        scale: active === null ? 0.6 : 1,
                        opacity: active === null ? 0 : 1,
                        rotate: active === null ? -6 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 24 }}
                    className="w-[26rem] -translate-x-1/2 -translate-y-1/2 overflow-hidden border border-ink/10 shadow-2xl bg-mute"
                >
                    {active !== null && (
                        <img
                            key={frame}
                            src={PROJECTS[active].img}
                            alt=""
                            className={`w-full aspect-[3/2] object-cover kenburns transition-[filter] duration-500 ${frame === 1 ? "contrast-[1.22] brightness-[1.07] saturate-[1.15]" : ""}`}
                        />
                    )}
                </motion.div>
            </motion.div>
        </section>
    );
}
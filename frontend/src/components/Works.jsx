import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import BigWord from "./BigWord";

const PROJECTS = [
    {
        id: "clauseiq",
        title: "ClauseIQ",
        desc: "Multi-agent contract review — risk ratings, redlines, exec reports.",
        tags: ["Google ADK", "Gemini 2.5", "Multi-Agent"],
        year: "2026",
        url: "https://github.com/nitindavegit/ClauseIQ",
        demo: "https://youtu.be/k825KadzE4M",
        video: "/videos/clauseiq.mp4",
        img: "https://static.prod-images.emergentagent.com/jobs/4c5c591a-b48f-48c9-b0be-80621eba5742/images/f2d6b1ab3f7698322d54cc94513ab4f16258410f1c0b3c4c293f922b25b75694.jpeg",
    },
    {
        id: "jobwise",
        title: "JobWise",
        desc: "AI hiring — resume parsing, candidate matching, ATS dashboards.",
        tags: ["FastAPI", "React", "PostgreSQL"],
        year: "2026",
        url: "https://github.com/nitindavegit/JobWise",
        demo: "https://youtu.be/5KHcX-GZemw",
        video: "/videos/jobwise.mp4",
        img: "https://static.prod-images.emergentagent.com/jobs/4c5c591a-b48f-48c9-b0be-80621eba5742/images/d560b5ca6e397c388c01ae772e375e9f9e11ff6845b77601b3b4af0673aa95f6.jpeg",
    },
    {
        id: "bytebrief",
        title: "ByteBrief",
        desc: "Four agents that find, summarize and publish trending tech news.",
        tags: ["CrewAI", "Gemini", "Serper"],
        year: "2025",
        url: "https://github.com/nitindavegit/CREWAI-X-Agent",
        demo: "https://youtu.be/jEnixmbFBII",
        video: "/videos/bytebrief.mp4",
        img: "https://static.prod-images.emergentagent.com/jobs/4c5c591a-b48f-48c9-b0be-80621eba5742/images/9200f97618345ed9e34a04553e03f6e950dc9bbfd5711877c2064071d80129c2.jpeg",
    },
    {
        id: "manimate",
        title: "Manimate",
        desc: "Prompts in, Manim-rendered educational videos out.",
        tags: ["Python", "Manim", "AI Video"],
        year: "2025",
        url: "https://github.com/nitindavegit/manimate-vision-forge",
        demo: "https://lnkd.in/p/daU_X_tR",
        video: "/videos/manimate.mp4",
        img: "https://static.prod-images.emergentagent.com/jobs/4c5c591a-b48f-48c9-b0be-80621eba5742/images/52eff74547d2e85237ed0841fb091e4e5af32896ea02b32e4ffe7584227f1a16.jpeg",
    },
];

function VideoEl({ src, poster }) {
    const ref = useRef(null);
    const inView = useInView(ref, { amount: 0.25 });
    useEffect(() => {
        const v = ref.current;
        if (!v) return;
        if (inView) v.play().catch(() => {});
        else v.pause();
    }, [inView]);
    return (
        <video
            ref={ref}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
        />
    );
}

function WorkMedia({ p }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });
    const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
    return (
        <motion.div
            ref={ref}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative overflow-hidden border border-line aspect-[16/9] transition-transform duration-700 ease-out group-hover:scale-[1.012]"
        >
            <motion.div
                variants={{
                    hidden: { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.3 },
                    visible: {
                        clipPath: "inset(0% 0% 0% 0%)",
                        opacity: 1,
                        transition: { duration: 1.15, ease: [0.76, 0, 0.24, 1] },
                    },
                }}
                className="absolute inset-0"
            >
                {p.video ? (
                    <motion.div style={{ y, scale: 1.04 }} className="absolute inset-0">
                        <VideoEl src={p.video} poster={p.img} />
                    </motion.div>
                ) : (
                    <div className="absolute inset-0 kenburns">
                        <motion.img
                            src={p.img}
                            alt={p.title}
                            loading="lazy"
                            style={{ y, scale: 1.08 }}
                            className="w-full h-full object-cover"
                            draggable={false}
                        />
                    </div>
                )}
            </motion.div>
        </motion.div>
    );
}

export default function Works() {
    return (
        <section
            id="works"
            data-testid="works"
            className="px-5 md:px-10 py-24 md:py-40"
        >
            <div className="flex items-center gap-4 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-6 md:mb-8">
                <span className="text-volt">02</span>
                <span className="h-px flex-1 bg-line" />
                <span>Selected work — 2025/26</span>
            </div>

            <BigWord
                text="Work"
                testid="works-heading"
                className="text-[24vw] md:text-[16vw] mb-8 md:mb-14"
            />

            <div className="border-b border-line">
                {PROJECTS.map((p, i) => (
                    <div key={p.id} className="border-t border-line pt-6 md:pt-8 pb-12 md:pb-20">
                        <div className="flex items-baseline justify-between font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase text-dim mb-6 md:mb-10">
                            <span>
                                <span className="text-volt">0{i + 1}</span> — {p.tags.join(" · ")}
                            </span>
                            <span>{p.year}</span>
                        </div>
                        <a
                            href={p.url}
                            target="_blank"
                            rel="noreferrer"
                            data-testid={`work-row-${p.id}`}
                            data-cursor="view"
                            className="group block"
                        >
                            <div className="flex items-end justify-between gap-6">
                                <h3 className="font-display font-extrabold uppercase tracking-tightest leading-[0.85] text-[13vw] md:text-[8vw] transition-transform duration-500 group-hover:translate-x-2 md:group-hover:translate-x-4">
                                    {p.title}
                                </h3>
                                <ArrowUpRight
                                    className="hidden md:block w-10 h-10 mb-2 shrink-0 text-dim transition-all duration-500 group-hover:text-volt group-hover:translate-x-1 group-hover:-translate-y-1"
                                    strokeWidth={1.25}
                                />
                            </div>
                            <p className="mt-3 md:mt-4 max-w-md font-body text-sm text-ink/60">
                                {p.desc}
                            </p>
                            {p.demo && (
                                <span
                                    data-testid={`work-demo-${p.id}`}
                                    className="inline-flex items-center gap-1 mt-3 font-mono text-[10px] tracking-[0.18em] uppercase text-volt"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        window.open(p.demo, "_blank");
                                    }}
                                >
                                    Watch demo ↗
                                </span>
                            )}
                            <div className={`mt-6 md:mt-10 md:w-[74%] ${i % 2 ? "md:ml-auto" : ""}`}>
                                <WorkMedia p={p} />
                            </div>
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
}
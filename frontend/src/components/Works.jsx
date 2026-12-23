import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import BigWord from "./BigWord";

const PROJECTS = [
    {
        id: "clauseiq",
        title: "ClauseIQ",
        desc: "Multi-agent contract review: risk ratings, redlines, exec reports.",
        tags: ["Google ADK", "Gemini 2.5", "Multi-Agent"],
        year: "2026",
        url: "https://github.com/nitindavegit/ClauseIQ",
        demo: "https://youtu.be/k825KadzE4M",
        video: "/videos/clauseiq.mp4",
        img: "/posters/clauseiq.jpg",
    },
    {
        id: "jobwise",
        title: "JobWise",
        desc: "AI hiring: resume parsing, candidate matching, ATS dashboards.",
        tags: ["FastAPI", "React", "PostgreSQL"],
        year: "2026",
        url: "https://github.com/nitindavegit/JobWise",
        demo: "https://youtu.be/5KHcX-GZemw",
        video: "/videos/jobwise.mp4",
        img: "/posters/jobwise.jpg",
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
        img: "/posters/bytebrief.jpg",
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
        img: "/posters/manimate.jpg",
    },
];

const SIDE_PROJECTS = [
    {
        id: "karmasplit",
        title: "Karma Split",
        desc: "Social expense tracker: split bills, earn karma, climb the leaderboard.",
        tags: ["Flutter", "Firebase", "Riverpod"],
        year: "2026",
        url: "https://github.com/nitindavegit/Karma-Split",
        demo: "https://youtube.com/shorts/WbNIxsJ654g",
        video: "/videos/karmasplit.mp4",
        portrait: true,
        img: "/posters/karmasplit.png",
    },
    {
        id: "fppshooter",
        title: "FPP Shooter",
        desc: "First-person shooter prototype: scoring system, stylized map, 100% Blueprints.",
        tags: ["Unreal Engine 5", "Blueprints", "Game Dev"],
        year: "2025",
        url: "https://github.com/nitindavegit/Shooting-FPP-game",
        demo: "https://youtu.be/i4vL4dlcDqA",
        video: "/videos/fppshooter.mp4",
        img: "/posters/fppshooter.jpg",
    },
];

function VideoEl({ src, poster, portrait = false }) {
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
            className={`w-full h-full ${portrait ? "object-contain" : "object-cover"}`}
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
                                <span className="text-volt">0{i + 1}</span> · {p.tags.join(" · ")}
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

            {/* ---- side projects · lighter, secondary ---- */}
            <div className="mt-20 md:mt-32">
                <p
                    data-testid="side-projects-label"
                    className="font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-8 md:mb-12"
                >
                    Side projects · beyond the AI work
                </p>
                <div className="grid md:grid-cols-2 gap-8 md:gap-10">
                    {SIDE_PROJECTS.map((p) => (
                        <a
                            key={p.id}
                            href={p.url}
                            target="_blank"
                            rel="noreferrer"
                            data-testid={`side-project-${p.id}`}
                            data-cursor="view"
                            className="group block"
                        >
                            <div
                                className={`relative overflow-hidden border border-line ${
                                    p.portrait
                                        ? "mx-auto aspect-[9/16] max-w-xs bg-black"
                                        : "aspect-[16/9]"
                                }`}
                            >
                                {p.video ? (
                                    <VideoEl src={p.video} poster={p.img} portrait={p.portrait} />
                                ) : (
                                    <img
                                        src={p.img}
                                        alt={p.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover kenburns"
                                        draggable={false}
                                    />
                                )}
                            </div>
                            <div className="mt-4 flex items-baseline justify-between gap-4">
                                <h3 className="font-display font-bold uppercase tracking-tightest text-xl md:text-2xl leading-none transition-transform duration-500 group-hover:translate-x-2">
                                    {p.title}
                                </h3>
                                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-dim shrink-0">
                                    {p.year}
                                </span>
                            </div>
                            <p className="mt-2 font-body text-sm text-ink/60 max-w-md">
                                {p.desc}
                            </p>
                            <p className="mt-2 font-mono text-[9px] md:text-[10px] tracking-[0.16em] uppercase text-dim">
                                {p.tags.join(" · ")}
                            </p>
                            {p.demo && (
                                <span
                                    data-testid={`side-demo-${p.id}`}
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
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
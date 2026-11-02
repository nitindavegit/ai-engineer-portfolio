import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const MANIMATE_IMG =
    "https://static.prod-images.emergentagent.com/jobs/4c5c591a-b48f-48c9-b0be-80621eba5742/images/9200f97618345ed9e34a04553e03f6e950dc9bbfd5711877c2064071d80129c2.jpeg";

const TERM_LINES = [
    "$ manimate render \"explain transformers in 60s\"",
    "› planning scenes — ok",
    "› writing manim code — ok",
    "› rendering frames — ok",
    "✓ video ready · 00:58",
];

function TermLine({ progress, index, children }) {
    const opacity = useTransform(
        progress,
        [0.5 + index * 0.07, 0.56 + index * 0.07],
        [0, 1]
    );
    const y = useTransform(
        progress,
        [0.5 + index * 0.07, 0.56 + index * 0.07],
        [8, 0]
    );
    return (
        <motion.p
            style={{ opacity, y }}
            className={`font-mono text-[9px] md:text-xs tracking-[0.06em] ${index === TERM_LINES.length - 1 ? "text-volt" : "text-paper/55"}`}
        >
            {children}
        </motion.p>
    );
}

export default function FoldDevice() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });

    const fold = useTransform(scrollYProgress, [0.05, 0.52], [-88, 0]);
    const glow = useTransform(scrollYProgress, [0.3, 0.55], [0, 1]);
    const lift = useTransform(scrollYProgress, [0.6, 1], [0, -26]);

    return (
        <section
            id="showcase"
            ref={ref}
            data-testid="fold-device"
            className="relative h-[230vh] border-t border-line"
        >
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden px-5">
                <div className="absolute top-20 left-5 md:top-12 md:left-10 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim">
                    <span className="text-volt">03</span> — In the machine
                </div>
                <div className="absolute top-20 right-5 md:top-12 md:right-10 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim text-right hidden sm:block">
                    manimate · unfold on scroll
                </div>

                <motion.div style={{ y: lift }} className="relative">
                    <div style={{ perspective: 1500 }}>
                        <motion.div
                            data-testid="fold-device-screen"
                            data-cursor="view"
                            style={{
                                rotateX: fold,
                                opacity: glow,
                                transformOrigin: "bottom center",
                            }}
                            className="w-[88vw] max-w-[740px] bg-ink text-paper border border-ink shadow-2xl will-change-transform"
                        >
                            <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/10">
                                <span className="w-2 h-2 rounded-full bg-white/25" />
                                <span className="w-2 h-2 rounded-full bg-white/25" />
                                <span className="w-2 h-2 rounded-full bg-white/25" />
                                <span className="ml-3 font-mono text-[9px] md:text-[10px] tracking-[0.18em] uppercase text-paper/50">
                                    manimate — studio
                                </span>
                            </div>
                            <div className="relative">
                                <img
                                    src={MANIMATE_IMG}
                                    alt="Manimate AI video studio"
                                    className="w-full aspect-[16/9] object-cover object-center opacity-90"
                                    draggable={false}
                                />
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/80 to-transparent px-4 md:px-6 pt-10 pb-3 md:pb-4 space-y-1">
                                    {TERM_LINES.map((l, i) => (
                                        <TermLine key={l} progress={scrollYProgress} index={i}>
                                            {l}
                                        </TermLine>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                    <div className="w-[94vw] max-w-[800px] h-2.5 md:h-3 mx-auto bg-gradient-to-b from-[#d8d8d4] to-[#efefec] border border-line rounded-b-lg" />
                </motion.div>

                <p className="absolute bottom-8 md:bottom-12 font-mono text-[9px] md:text-[11px] tracking-[0.2em] uppercase text-dim">
                    A machine that unfolds — fig. 03
                </p>
            </div>
        </section>
    );
}
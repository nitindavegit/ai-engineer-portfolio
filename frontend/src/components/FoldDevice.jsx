import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const CHAT = [
    { from: "you", text: '"Review this NDA for me."' },
    { from: "clauseiq", text: "Parsed 14 clauses — 3 flagged high risk." },
    { chips: ["AUTO-RENEWAL · HIGH", "IP ASSIGNMENT · HIGH"] },
    { from: "clauseiq", text: "Redlines drafted. Executive report ready." },
];

function Bubble({ progress, index, children, right }) {
    const start = 0.66 + index * 0.06;
    const opacity = useTransform(progress, [start, start + 0.05], [0, 1]);
    const y = useTransform(progress, [start, start + 0.05], [14, 0]);
    return (
        <motion.div
            style={{ opacity, y }}
            className={`flex ${right ? "justify-end" : "justify-start"}`}
        >
            {children}
        </motion.div>
    );
}

export default function FoldDevice() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });

    const fold = useTransform(scrollYProgress, [0.08, 0.5], [1, 0]);
    const leftRot = useTransform(fold, [1, 0], [-84, 0]);
    const rightRot = useTransform(fold, [1, 0], [84, 0]);
    const deviceTilt = useTransform(scrollYProgress, [0.05, 0.55], [-22, 0]);
    const deviceScale = useTransform(scrollYProgress, [0.05, 0.55], [0.88, 1]);
    const screenOpacity = useTransform(scrollYProgress, [0.55, 0.72], [0, 1]);
    const gloss = useTransform(scrollYProgress, [0.3, 0.6], [0.5, 0]);
    const lift = useTransform(scrollYProgress, [0.6, 1], [0, -18]);

    return (
        <section
            id="showcase"
            ref={ref}
            data-testid="fold-device"
            className="relative h-[260vh] border-t border-line"
        >
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden px-5">
                <div className="absolute top-20 left-5 md:top-12 md:left-10 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim">
                    <span className="text-volt">03</span> — Pocket edition
                </div>
                <div className="absolute top-20 right-5 md:top-12 md:right-10 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim text-right hidden sm:block">
                    clauseiq · unfolds on scroll
                </div>

                <motion.div
                    style={{ y: lift, rotateY: deviceTilt, scale: deviceScale }}
                    className="relative will-change-transform"
                >
                    <div
                        style={{ perspective: 1700 }}
                        className="relative w-[290px] md:w-[330px] h-[580px] md:h-[660px]"
                    >
                        {/* left half */}
                        <motion.div
                            style={{ rotateY: leftRot, transformOrigin: "right center" }}
                            className="absolute inset-y-0 left-0 w-1/2 bg-ink rounded-l-[2.6rem] border border-ink overflow-hidden will-change-transform"
                            data-testid="fold-left"
                        >
                            <motion.div
                                style={{ opacity: gloss }}
                                className="absolute inset-0 bg-gradient-to-r from-white/25 to-transparent"
                            />
                        </motion.div>
                        {/* right half */}
                        <motion.div
                            style={{ rotateY: rightRot, transformOrigin: "left center" }}
                            className="absolute inset-y-0 right-0 w-1/2 bg-ink rounded-r-[2.6rem] border border-ink overflow-hidden will-change-transform"
                            data-testid="fold-right"
                        >
                            <motion.div
                                style={{ opacity: gloss }}
                                className="absolute inset-0 bg-gradient-to-l from-white/25 to-transparent"
                            />
                        </motion.div>
                        {/* spine */}
                        <div className="absolute inset-y-3 left-1/2 w-[2px] -translate-x-1/2 bg-black/70" />

                        {/* screen — fades in as the phone opens */}
                        <motion.div
                            style={{ opacity: screenOpacity }}
                            data-testid="fold-screen"
                            className="absolute inset-[10px] rounded-[2rem] bg-ink overflow-hidden flex flex-col border border-white/10"
                        >
                            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                                <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-paper/60">
                                    ClauseIQ — agent session
                                </span>
                                <span className="w-1.5 h-1.5 rounded-full bg-volt pulse-dot" />
                            </div>

                            <div className="flex-1 px-3.5 py-4 space-y-3 overflow-hidden">
                                {CHAT.map((m, i) =>
                                    m.chips ? (
                                        <Bubble key={i} progress={scrollYProgress} index={i}>
                                            <div className="flex flex-wrap gap-1.5">
                                                {m.chips.map((c) => (
                                                    <span
                                                        key={c}
                                                        className="font-mono text-[8px] tracking-[0.14em] uppercase border border-volt text-volt px-2 py-1"
                                                    >
                                                        {c}
                                                    </span>
                                                ))}
                                            </div>
                                        </Bubble>
                                    ) : (
                                        <Bubble
                                            key={i}
                                            progress={scrollYProgress}
                                            index={i}
                                            right={m.from === "you"}
                                        >
                                            <p
                                                className={`font-body text-[11px] leading-relaxed max-w-[80%] px-3 py-2 ${
                                                    m.from === "you"
                                                        ? "bg-white/10 text-paper/90 rounded-xl rounded-br-sm"
                                                        : "text-paper/90 border-l-2 border-volt pl-3"
                                                }`}
                                            >
                                                {m.from !== "you" && (
                                                    <span className="block font-mono text-[8px] tracking-[0.18em] uppercase text-volt mb-1">
                                                        clauseiq
                                                    </span>
                                                )}
                                                {m.text}
                                            </p>
                                        </Bubble>
                                    )
                                )}
                            </div>

                            <div className="px-3.5 pb-4">
                                <div className="border border-white/15 rounded-full px-4 py-2.5 font-mono text-[9px] tracking-[0.14em] text-paper/40">
                                    Ask about a clause…
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                <p className="absolute bottom-8 md:bottom-12 font-mono text-[9px] md:text-[11px] tracking-[0.2em] uppercase text-dim">
                    A phone that unfolds — fig. 03
                </p>
            </div>
        </section>
    );
}
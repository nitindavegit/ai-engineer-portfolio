import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import BigWord from "./BigWord";
import Asterisk from "./Asterisk";

const ROLES = [
    {
        years: "Feb — Apr 2026",
        role: "AI Project Intern",
        org: "Infosys Springboard",
        note: "Built an AI contract-compliance checker in a six-person agile team.",
        ghost: "2026",
    },
    {
        years: "2023 — 2027",
        role: "B.E. Computer Eng.",
        org: "Ghandhy Govt. Engineering College",
        note: "Surat — CGPA 9.09.",
        ghost: "'23—27",
    },
    {
        years: "2025",
        role: "NPTEL Certification",
        org: "NPTEL",
        note: "Certified coursework completed.",
        ghost: "2025",
    },
];

const RECOG = [
    {
        title: "Google Agentic AI Program",
        sub: "Five-day intensive — hands-on agent builds",
    },
    {
        title: "Frontend Internship",
        sub: "Shipped production UI",
    },
    {
        title: "Techfest Event Lead",
        sub: "Led a flagship college techfest event",
    },
];

function Row({ r, i }) {
    const ref = useRef(null);
    const active = useInView(ref, { amount: 0.6 });
    const fromLeft = i % 2 === 0;

    return (
        <div
            ref={ref}
            data-testid={`experience-row-${i}`}
            className="group relative pl-7 md:pl-10 border-t border-line py-7 md:py-9 transition-colors duration-300 hover:bg-mute"
        >
            {/* ghost year blooms behind the active row */}
            <motion.span
                aria-hidden="true"
                initial={false}
                animate={{
                    opacity: active ? 1 : 0,
                    scale: active ? 1 : 0.9,
                    y: "-50%",
                }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-2 md:right-8 top-1/2 font-display font-extrabold uppercase leading-none text-[20vw] md:text-[9vw] text-ink/[0.07] select-none pointer-events-none"
            >
                {r.ghost}
            </motion.span>

            <motion.span
                aria-hidden="true"
                animate={{
                    backgroundColor: active ? "#2E2EFF" : "#ffffff",
                    borderColor: active ? "#2E2EFF" : "#8a8a86",
                    scale: active ? 1.25 : 1,
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-[-4.5px] top-9 md:top-11 w-2 h-2 rounded-full border z-10"
            />
            <motion.div
                initial={{ opacity: 0, x: fromLeft ? -56 : 56, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.85, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 grid grid-cols-12 gap-2 md:gap-6 items-baseline"
            >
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
            </motion.div>
        </div>
    );
}

export default function Experience() {
    const listRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: listRef,
        offset: ["start 0.75", "end 0.55"],
    });
    const dotTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section
            id="experience"
            data-testid="experience"
            className="px-5 md:px-10 py-24 md:py-40 overflow-hidden"
        >
            <div className="flex items-center gap-4 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-6 md:mb-8">
                <span className="text-volt">05</span>
                <span className="h-px flex-1 bg-line" />
                <span>Experience & education</span>
            </div>

            <BigWord
                text="Journey"
                testid="experience-heading"
                className="text-[20vw] md:text-[11vw] mb-10 md:mb-16"
            />

            <div ref={listRef} className="relative border-b border-line">
                <div
                    aria-hidden="true"
                    className="absolute left-0 top-0 bottom-0 w-px bg-line"
                />
                <motion.div
                    aria-hidden="true"
                    data-testid="journey-progress"
                    style={{ scaleY: scrollYProgress }}
                    className="absolute left-0 top-0 bottom-0 w-px bg-volt origin-top"
                />
                <motion.span
                    aria-hidden="true"
                    data-testid="journey-traveler"
                    style={{ top: dotTop }}
                    className="absolute left-[-4px] -mt-1 w-2 h-2 rounded-full bg-volt shadow-[0_0_14px_rgba(46,46,255,0.65)]"
                />
                {ROLES.map((r, i) => (
                    <Row key={r.org} r={r} i={i} />
                ))}
            </div>

            <p className="mt-14 md:mt-20 mb-6 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim">
                Recognition
            </p>
            <div className="grid md:grid-cols-3 gap-px bg-line border border-line">
                {RECOG.map((r, i) => (
                    <motion.div
                        key={r.title}
                        data-testid={`recog-${i}`}
                        initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="group bg-paper p-7 md:p-8 transition-colors duration-500 hover:bg-ink hover:text-paper"
                    >
                        <Asterisk className="w-3.5 h-3.5 text-volt mb-5 spin-slow" />
                        <p className="font-display font-bold uppercase tracking-tightest text-lg md:text-xl leading-tight">
                            {r.title}
                        </p>
                        <p className="mt-2 font-mono text-[9px] md:text-[10px] tracking-[0.16em] uppercase text-dim group-hover:text-paper/60">
                            {r.sub}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
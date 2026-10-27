import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const TEXT = [
    { t: "I" },
    { t: "build" },
    { t: "systems" },
    { t: "that" },
    { t: "learn", accent: true },
    { t: "—" },
    { t: "language" },
    { t: "models" },
    { t: "with" },
    { t: "judgement," },
    { t: "agents" },
    { t: "with" },
    { t: "taste,", accent: true },
    { t: "and" },
    { t: "pipelines" },
    { t: "that" },
    { t: "hold" },
    { t: "at" },
    { t: "3am." },
];

const STATS = [
    { k: "07+", v: "Years in the field" },
    { k: "40+", v: "Models shipped to production" },
    { k: "18", v: "Talks & papers" },
    { k: "3.4B", v: "Tokens served daily" },
];

function Word({ progress, range, children, accent }) {
    const opacity = useTransform(progress, range, [0.07, 1]);
    return (
        <motion.span
            style={{ opacity }}
            className={
                accent
                    ? "font-serifaccent italic tracking-normal"
                    : undefined
            }
        >
            {children}{" "}
        </motion.span>
    );
}

export default function About() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.3 });
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.85", "end 0.45"],
    });

    return (
        <section
            id="about"
            data-testid="about"
            ref={ref}
            className="px-5 md:px-10 py-24 md:py-40"
        >
            <div className="flex items-center gap-4 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-10 md:mb-16">
                <span>01</span>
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
                        progress={scrollYProgress}
                        range={[i / TEXT.length, (i + 1) / TEXT.length]}
                        accent={w.accent}
                    >
                        {w.t}
                    </Word>
                ))}
            </p>

            <p
                data-testid="about-body"
                className="mt-10 md:mt-14 max-w-xl font-body text-sm md:text-base leading-relaxed text-ink/70"
            >
                Seven years across research labs and product teams — training
                models, then making them behave in the real world. I care about
                the unglamorous parts: evals, latency budgets, graceful
                failures. The result is AI you can actually ship.
            </p>

            <div
                data-testid="about-stats"
                className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 border-t border-line"
            >
                {STATS.map((s, i) => (
                    <motion.div
                        key={s.v}
                        initial={{ opacity: 0, y: 24 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{
                            duration: 0.7,
                            delay: i * 0.1,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="py-8 md:py-10 pr-6 border-b md:border-b-0 md:border-r border-line last:border-r-0 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0"
                    >
                        <p className="font-display font-extrabold tracking-tightest text-4xl md:text-6xl">
                            {s.k}
                        </p>
                        <p className="mt-2 font-mono text-[9px] md:text-[10px] tracking-[0.18em] uppercase text-dim">
                            {s.v}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
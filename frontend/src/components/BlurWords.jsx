import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ROWS = ["AGENTS", "SYSTEMS", "SHIPPED"];

export default function BlurWords() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const x1 = useTransform(scrollYProgress, [0, 1], ["7%", "-7%"]);
    const x2 = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
    const x3 = useTransform(scrollYProgress, [0, 1], ["5%", "-11%"]);
    const xs = [x1, x2, x3];

    return (
        <section
            ref={ref}
            data-testid="blur-words"
            className="relative h-[110vh] flex items-center justify-center overflow-hidden border-t border-line"
        >
            {/* blurred lower layer */}
            <div
                aria-hidden="true"
                className="absolute inset-0 flex flex-col items-center justify-center select-none"
            >
                {ROWS.map((word, i) => (
                    <motion.h3
                        key={word}
                        style={{ x: xs[i] }}
                        className="font-display font-extrabold uppercase tracking-tightest leading-[0.78] text-[26vw] text-ink blur-[16px] opacity-[0.09] will-change-transform"
                    >
                        {word}
                    </motion.h3>
                ))}
            </div>

            {/* crisp upper layer */}
            <div className="relative z-10 text-center px-5">
                <p className="font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-6 md:mb-8">
                    Interlude — philosophy
                </p>
                <motion.p
                    data-testid="blur-words-foreground"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display font-extrabold uppercase tracking-tightest leading-[0.92] text-[10vw] md:text-[6.5vw]"
                >
                    Make it work.
                    <br />
                    <span className="font-serifaccent italic normal-case tracking-normal font-normal">
                        then make it beautiful.
                    </span>
                </motion.p>
            </div>
        </section>
    );
}
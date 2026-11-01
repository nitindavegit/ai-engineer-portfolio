import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const L1 = "NITIN".split("");
const L2 = "DAVE".split("");

const letter = {
    hidden: { y: "112%" },
    visible: (i) => ({
        y: "0%",
        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.25 + i * 0.055 },
    }),
};

function Letters({ chars, offset, testid }) {
    return (
        <span className="block overflow-hidden pb-[0.08em]" data-testid={testid}>
            {chars.map((c, i) => (
                <motion.span
                    key={i}
                    variants={letter}
                    custom={offset + i}
                    initial="hidden"
                    animate="visible"
                    className="inline-block will-change-transform"
                >
                    {c}
                </motion.span>
            ))}
        </span>
    );
}

export default function Preloader({ onDone }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let raf;
        const t0 = performance.now();
        const dur = 2000;
        const tick = (t) => {
            const p = Math.min(1, (t - t0) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(eased * 100));
            if (p < 1) raf = requestAnimationFrame(tick);
            else setTimeout(onDone, 450);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <motion.div
            data-testid="preloader"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] bg-paper text-ink flex flex-col justify-between px-5 md:px-10 py-6 md:py-8 overflow-hidden"
        >
            <div className="flex justify-between font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase">
                <span>Folio — ©2026</span>
                <span className="text-dim">AI Engineer</span>
            </div>

            <h1 className="font-display font-extrabold uppercase tracking-tightest leading-[0.82] text-[22vw] md:text-[14vw]">
                <Letters chars={L1} offset={0} testid="preloader-name-1" />
                <span className="flex items-center gap-[1.5vw]">
                    <Letters chars={L2} offset={L1.length} testid="preloader-name-2" />
                    <motion.span
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.7, delay: 1.05, ease: [0.76, 0, 0.24, 1] }}
                        className="block w-[2.2vw] h-[14vw] md:h-[8.5vw] bg-ink origin-bottom"
                    />
                </span>
            </h1>

            <div>
                <div className="flex items-end justify-between font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase mb-3">
                    <span className="text-dim">Loading weights</span>
                    <span data-testid="preloader-counter" className="tabular-nums">
                        {String(count).padStart(3, "0")}
                    </span>
                </div>
                <div className="h-px bg-line relative overflow-hidden">
                    <motion.div
                        className="absolute inset-0 bg-ink origin-left"
                        style={{ scaleX: count / 100 }}
                    />
                </div>
            </div>
        </motion.div>
    );
}
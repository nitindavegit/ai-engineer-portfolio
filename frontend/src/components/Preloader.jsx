import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Preloader({ onDone }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let raf;
        const t0 = performance.now();
        const dur = 1600;
        const tick = (t) => {
            const p = Math.min(1, (t - t0) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(eased * 100));
            if (p < 1) raf = requestAnimationFrame(tick);
            else setTimeout(onDone, 300);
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
            className="fixed inset-0 z-[100] bg-paper text-ink flex flex-col justify-between px-5 md:px-10 py-6 md:py-8"
        >
            <div className="flex justify-between font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase">
                <span>Nitin Dave</span>
                <span className="text-dim">Folio — ©2026</span>
            </div>

            <div className="flex items-end justify-between gap-6">
                <p className="font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase text-dim mb-3 md:mb-6">
                    Loading weights
                    <span className="animate-pulse">...</span>
                </p>
                <p
                    data-testid="preloader-counter"
                    className="font-display font-extrabold leading-[0.8] tracking-tightest text-[28vw] md:text-[15vw] tabular-nums"
                >
                    {count}
                </p>
            </div>

            <div className="h-px bg-line relative overflow-hidden -mx-0">
                <motion.div
                    className="absolute inset-0 bg-ink origin-left"
                    style={{ scaleX: count / 100 }}
                />
            </div>
        </motion.div>
    );
}
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const GLYPHS = "▮◆<>/{}[]=+*#%01ZXKMN";
const L1 = "NITIN";
const L2 = "DAVE";

export default function Preloader({ onDone }) {
    const [count, setCount] = useState(0);
    const [l1, setL1] = useState(GLYPHS[0].repeat(L1.length));
    const [l2, setL2] = useState(GLYPHS[0].repeat(L2.length));

    useEffect(() => {
        let raf;
        const t0 = performance.now();
        const dur = 2100;
        const scramble = (word, p, offset) =>
            word
                .split("")
                .map((c, i) =>
                    p > 0.16 + (offset + i) * 0.055
                        ? c
                        : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
                )
                .join("");
        const tick = (t) => {
            const p = Math.min(1, (t - t0) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(eased * 100));
            setL1(scramble(L1, eased, 0));
            setL2(scramble(L2, eased, L1.length));
            if (p < 1) raf = requestAnimationFrame(tick);
            else setTimeout(onDone, 450);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const lineOf = (s, testid) => (
        <span className="block" data-testid={testid}>
            {s.split("").map((c, i) => (
                <span key={i} className="inline-block w-[0.66em] text-left">
                    {c}
                </span>
            ))}
        </span>
    );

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

            <h1 className="font-display font-extrabold uppercase tracking-tightest leading-[0.85] text-[22vw] md:text-[14vw]">
                {lineOf(l1, "preloader-name-1")}
                {lineOf(l2, "preloader-name-2")}
            </h1>

            <div>
                <div className="flex items-end justify-between font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase mb-3">
                    <span className="text-dim">Decoding identity</span>
                    <span data-testid="preloader-counter" className="tabular-nums">
                        {String(count).padStart(3, "0")}
                    </span>
                </div>
                <div className="h-px bg-line relative overflow-hidden">
                    <motion.div
                        className="absolute inset-0 bg-volt origin-left"
                        style={{ scaleX: count / 100 }}
                    />
                </div>
            </div>
        </motion.div>
    );
}
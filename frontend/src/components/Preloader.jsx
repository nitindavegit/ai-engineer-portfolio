import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const GLYPHS = "▮◆<>/{}[]=+*#%01ZXKMN";
const L1 = "NITIN";
const L2 = "DAVE";

const BOOT = [
    "> init portfolio.kernel",
    "> mounting agents: adk · crewai",
    "> loading weights",
    "> decoding identity",
    "> ready ✓",
];

export default function Preloader({ onDone }) {
    const [count, setCount] = useState(0);
    const [l1, setL1] = useState(GLYPHS[0].repeat(L1.length));
    const [l2, setL2] = useState(GLYPHS[0].repeat(L2.length));
    const [bootIdx, setBootIdx] = useState(0);

    useEffect(() => {
        let raf;
        const t0 = performance.now();
        const dur = 1400;
        let lastUpdate = t0;
        const scramble = (word, p, offset) =>
            word
                .split("")
                .map((c, i) =>
                    p > 0.3 + (offset + i) * 0.05
                        ? c
                        : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
                )
                .join("");
        const tick = (t) => {
            const raw = Math.min(1, (t - t0) / dur);
            // plateau-heavy ease: pauses at 30% and 70% like a real boot
            const e =
                raw < 0.3
                    ? raw * 0.9
                    : raw < 0.45
                      ? 0.27 + (raw - 0.3) * 0.2
                      : raw < 0.7
                        ? 0.3 + (raw - 0.45) * 1.6
                        : raw < 0.85
                          ? 0.7 + (raw - 0.7) * 0.33
                          : 0.75 + (raw - 0.85) * 1.67;
            const p = Math.min(1, Math.max(0, e));
            if (t - lastUpdate >= 50 || raw === 1) {
                setCount(Math.round(p * 100));
                setL1(scramble(L1, p, 0));
                setL2(scramble(L2, p, L1.length));
                setBootIdx(Math.min(BOOT.length - 1, Math.floor(raw * BOOT.length)));
                lastUpdate = t;
            }
            if (raw < 1) raf = requestAnimationFrame(tick);
            else onDone();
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
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] bg-paper text-ink flex flex-col justify-between px-5 md:px-10 py-6 md:py-8 overflow-hidden"
        >
            <div className="flex justify-between font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase">
                <span>Folio · ©2026</span>
                <span className="text-dim">AI Engineer</span>
            </div>

            <div>
                <div className="font-mono text-[10px] md:text-xs tracking-[0.18em] uppercase text-dim mb-6 md:mb-10 h-4 flex items-center gap-2">
                    <span
                        data-testid="preloader-boot"
                        key={bootIdx}
                        className="inline-block"
                    >
                        {BOOT[bootIdx]}
                    </span>
                    <span className="w-2.5 h-4 bg-volt animate-pulse inline-block" />
                </div>
                <h1 className="font-display font-extrabold uppercase tracking-tightest leading-[0.85] text-[22vw] md:text-[14vw]">
                    {lineOf(l1, "preloader-name-1")}
                    {lineOf(l2, "preloader-name-2")}
                </h1>
            </div>

            <div>
                <div className="flex items-end justify-between font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase mb-3">
                    <span className="text-dim">Compiling portfolio</span>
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
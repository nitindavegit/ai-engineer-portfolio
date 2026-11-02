import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Cursor() {
    const [enabled, setEnabled] = useState(false);
    const [mode, setMode] = useState("default");
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
    const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });

    useEffect(() => {
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
        if (!fine.matches) return;
        setEnabled(true);
        const move = (e) => {
            x.set(e.clientX);
            y.set(e.clientY);
        };
        const over = (e) => {
            if (e.target.closest('[data-cursor="view"]')) setMode("view");
            else if (e.target.closest("a, button, [data-hover]")) setMode("link");
            else setMode("default");
        };
        window.addEventListener("mousemove", move);
        window.addEventListener("mouseover", over);
        return () => {
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mouseover", over);
        };
    }, [x, y]);

    if (!enabled) return null;
    const isView = mode === "view";

    return (
        <>
            <motion.div
                data-testid="custom-cursor-dot"
                aria-hidden="true"
                className="fixed top-0 left-0 z-[96] pointer-events-none w-2 h-2 -ml-1 -mt-1 rounded-full bg-white mix-blend-difference"
                style={{ x, y }}
                animate={{ scale: isView ? 0 : 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
            />
            <motion.div
                data-testid="custom-cursor-ring"
                aria-hidden="true"
                className="fixed top-0 left-0 z-[95] pointer-events-none w-9 h-9 -ml-[18px] -mt-[18px] rounded-full border border-white mix-blend-difference"
                style={{ x: rx, y: ry }}
                animate={{
                    scale: mode === "link" ? 1.8 : 1,
                    opacity: isView ? 0 : 0.6,
                }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
            />
            <motion.div
                data-testid="custom-cursor-view"
                aria-hidden="true"
                className="fixed top-0 left-0 z-[95] pointer-events-none w-24 h-24 -ml-12 -mt-12 rounded-full bg-ink text-paper flex items-center justify-center gap-1 font-mono text-[9px] tracking-[0.2em] uppercase"
                style={{ x: rx, y: ry }}
                animate={{ scale: isView ? 1 : 0, opacity: isView ? 1 : 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
                View
                <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
            </motion.div>
        </>
    );
}
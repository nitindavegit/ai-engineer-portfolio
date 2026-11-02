import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Cursor() {
    const [enabled, setEnabled] = useState(false);
    const [mode, setMode] = useState("default");
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const rx = useSpring(x, { stiffness: 320, damping: 28, mass: 0.55 });
    const ry = useSpring(y, { stiffness: 320, damping: 28, mass: 0.55 });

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
            {/* dot — inverts with background */}
            <motion.div
                data-testid="custom-cursor-dot"
                aria-hidden="true"
                className="fixed top-0 left-0 z-[97] pointer-events-none w-2 h-2 -ml-1 -mt-1 rounded-full bg-white mix-blend-difference"
                style={{ x, y }}
                animate={{ scale: isView ? 0 : mode === "link" ? 1.6 : 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
            />
            {/* link ring — inverts with background */}
            <motion.div
                data-testid="custom-cursor-ring"
                aria-hidden="true"
                className="fixed top-0 left-0 z-[96] pointer-events-none w-9 h-9 -ml-[18px] -mt-[18px] rounded-full border border-white mix-blend-difference"
                style={{ x: rx, y: ry }}
                animate={{ scale: mode === "link" ? 1.8 : 1, opacity: isView ? 0 : 0.55 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
            />
            {/* view circle — white w/ difference flips to black on light bg; arrow is white w/ difference so it always opposes the circle */}
            <motion.div
                data-testid="custom-cursor-view"
                aria-hidden="true"
                className="fixed top-0 left-0 z-[95] pointer-events-none w-[92px] h-[92px] -ml-[46px] -mt-[46px] rounded-full bg-white mix-blend-difference"
                style={{ x: rx, y: ry }}
                animate={{ scale: isView ? 1 : 0 }}
                transition={{ type: "spring", stiffness: 240, damping: 19 }}
            />
            <motion.div
                data-testid="custom-cursor-view-arrow"
                aria-hidden="true"
                className="fixed top-0 left-0 z-[98] pointer-events-none w-[92px] h-[92px] -ml-[46px] -mt-[46px] flex items-center justify-center text-white mix-blend-difference"
                style={{ x: rx, y: ry }}
                animate={{ scale: isView ? 1 : 0, rotate: isView ? 0 : -45 }}
                transition={{ type: "spring", stiffness: 240, damping: 19 }}
            >
                <ArrowUpRight className="w-7 h-7" strokeWidth={1.5} />
            </motion.div>
        </>
    );
}
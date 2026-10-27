import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
    const [enabled, setEnabled] = useState(false);
    const [hovering, setHovering] = useState(false);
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
            setHovering(!!e.target.closest("a, button, [data-hover]"));
        };
        window.addEventListener("mousemove", move);
        window.addEventListener("mouseover", over);
        return () => {
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mouseover", over);
        };
    }, [x, y]);

    if (!enabled) return null;

    return (
        <>
            <motion.div
                data-testid="custom-cursor-dot"
                aria-hidden="true"
                className="fixed top-0 left-0 z-[96] pointer-events-none w-2 h-2 -ml-1 -mt-1 rounded-full bg-white mix-blend-difference"
                style={{ x, y }}
            />
            <motion.div
                data-testid="custom-cursor-ring"
                aria-hidden="true"
                className="fixed top-0 left-0 z-[95] pointer-events-none w-9 h-9 -ml-[18px] -mt-[18px] rounded-full border border-white mix-blend-difference"
                style={{ x: rx, y: ry }}
                animate={{ scale: hovering ? 1.9 : 1, opacity: hovering ? 0.9 : 0.55 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
            />
        </>
    );
}
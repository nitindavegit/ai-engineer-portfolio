import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function CursorArrow() {
    return (
        <svg
            viewBox="0 0 72 72"
            className="w-10 h-10"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="square"
            strokeLinejoin="miter"
            aria-hidden="true"
        >
            <path d="M22 50 L50 22" />
            <path d="M50 22 L50 40" />
            <path d="M50 22 L32 22" />
        </svg>
    );
}

export default function Cursor() {
    const [enabled, setEnabled] = useState(false);
    const [hovering, setHovering] = useState(false);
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
            setHovering(
                !!e.target.closest('a, button, [data-hover], [data-cursor="view"], input, textarea, label')
            );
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
            {/* plain circle — white with difference blend, auto-inverts on any background */}
            <motion.div
                data-testid="custom-cursor"
                aria-hidden="true"
                className="fixed top-0 left-0 z-[96] pointer-events-none w-[72px] h-[72px] -ml-9 -mt-9 rounded-full bg-white mix-blend-difference"
                style={{ x: rx, y: ry }}
                animate={{ scale: hovering ? 1.18 : 0.85 }}
                transition={{ type: "spring", stiffness: 240, damping: 19 }}
            />
            {/* hand-drawn arrow — white with difference blend, always opposes the circle */}
            <motion.div
                data-testid="custom-cursor-arrow"
                aria-hidden="true"
                className="fixed top-0 left-0 z-[97] pointer-events-none w-[72px] h-[72px] -ml-9 -mt-9 flex items-center justify-center text-white mix-blend-difference"
                style={{ x: rx, y: ry }}
                animate={{ scale: hovering ? 1.18 : 0.85, rotate: hovering ? 0 : -12 }}
                transition={{ type: "spring", stiffness: 240, damping: 19 }}
            >
                <CursorArrow />
            </motion.div>
        </>
    );
}
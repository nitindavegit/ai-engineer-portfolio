import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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
                !!e.target.closest('a, button, [data-hover], [data-cursor="view"]')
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
            {/* single arrow — white with difference blend, always opposes the circle */}
            <motion.div
                data-testid="custom-cursor-arrow"
                aria-hidden="true"
                className="fixed top-0 left-0 z-[97] pointer-events-none w-[72px] h-[72px] -ml-9 -mt-9 flex items-center justify-center text-white mix-blend-difference"
                style={{ x: rx, y: ry }}
                animate={{ scale: hovering ? 1.18 : 0.85, rotate: hovering ? 0 : -12 }}
                transition={{ type: "spring", stiffness: 240, damping: 19 }}
            >
                <ArrowUpRight className="w-6 h-6" strokeWidth={1.5} />
            </motion.div>
        </>
    );
}
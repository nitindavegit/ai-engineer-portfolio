import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function CountUp({
    to,
    decimals = 0,
    pad = 0,
    locale = false,
    duration = 1500,
    className = "",
    testid,
}) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.6 });
    const [v, setV] = useState(0);

    useEffect(() => {
        if (!inView) return;
        let raf;
        const t0 = performance.now();
        const tick = (t) => {
            const p = Math.min(1, (t - t0) / duration);
            const e = 1 - Math.pow(1 - p, 4);
            setV(to * e);
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [inView, to, duration]);

    let out = decimals ? v.toFixed(decimals) : String(Math.round(v));
    if (pad) out = out.padStart(pad, "0");
    if (locale) out = Math.round(v).toLocaleString("en-US");

    return (
        <span ref={ref} data-testid={testid} className={className}>
            {out}
        </span>
    );
}
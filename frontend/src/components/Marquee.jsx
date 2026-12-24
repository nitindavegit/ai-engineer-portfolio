import { useEffect, useRef } from "react";
import {
    motion,
    useAnimationFrame,
    useInView,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    useVelocity,
} from "framer-motion";

const ITEMS = [
    "Multi-Agent Systems",
    "Deep Learning",
    "Google ADK",
    "PyTorch",
    "LLM Applications",
    "Neural Networks",
    "CrewAI",
    "CNN",
    "FastAPI",
    "RNN",
    "Transformers",
    "LSTM",
];

const LANE = { items: ITEMS, direction: -1, speed: 1 };

const SPEED = 60;                 // px per second
const EDGE_MASK =
    "[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] " +
    "[-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]";

const wrapX = (v, w) => (((v % w) + w) % w) - w;   // keeps the track position inside [-w, 0)

function TickerLane({ lane, active, reduced, skewX, scrollVelocity }) {
    const x = useMotionValue(0);
    const copyRef = useRef(null);
    const width = useRef(0);
    const drag = useRef({ on: false, lastX: 0, lastT: 0, v: 0 });
    const glide = useRef(0);
    useEffect(() => {
        const el = copyRef.current;
        if (!el) return undefined;
        const measure = () => {
            const nextWidth = el.getBoundingClientRect().width;
            if (!nextWidth) return;
            if (width.current) {
                x.set((x.get() / width.current) * nextWidth);
            } else if (lane.direction > 0) {
                x.set(-nextWidth);
            }
            width.current = nextWidth;
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
    }, [lane.direction, x]);

    useAnimationFrame((_, delta) => {
        const trackWidth = width.current;
        if (!trackWidth || reduced || !active || drag.current.on) return;
        const dt = Math.min(delta, 64) / 1000;
        const scrollSpeed = scrollVelocity.get();
        const scrollDirection = scrollSpeed < -40 ? -1 : scrollSpeed > 40 ? 1 : 1;
        const boost = 1 + Math.min(Math.abs(scrollSpeed) / 450, 5);
        const movement = lane.direction * scrollDirection * SPEED * lane.speed * boost * dt + glide.current * dt;
        glide.current *= Math.exp(-5 * dt);
        x.set(wrapX(x.get() + movement, trackWidth));
    });

    const onDown = (e) => {
        if (reduced || (e.pointerType === "mouse" && e.button !== 0)) return;
        drag.current = { on: true, lastX: e.clientX, lastT: performance.now(), v: 0 };
        glide.current = 0;
        e.currentTarget.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
        const d = drag.current;
        if (!d.on || !width.current) return;
        const now = performance.now();
        const dx = e.clientX - d.lastX;
        const dt = Math.max(1, now - d.lastT) / 1000;
        x.set(wrapX(x.get() + dx, width.current));
        d.v = 0.8 * d.v + 0.2 * (dx / dt);
        d.lastX = e.clientX;
        d.lastT = now;
    };
    const onUp = (e) => {
        if (!drag.current.on) return;
        drag.current.on = false;
        glide.current = Math.max(-2500, Math.min(2500, drag.current.v));
        try { e.currentTarget.releasePointerCapture(e.pointerId); } catch (err) { /* already released */ }
    };

    const copy = (copyIndex) => (
        <div
            key={copyIndex}
            ref={copyIndex === 0 ? copyRef : null}
            aria-hidden={copyIndex > 0 || undefined}
            className="flex w-max shrink-0 items-center"
        >
            {lane.items.map((word) => (
                <span key={word} className="flex shrink-0 items-center gap-6 pr-6 md:gap-10 md:pr-10">
                    <span className="font-display text-5xl font-bold uppercase leading-none tracking-tightest whitespace-nowrap text-paper md:text-8xl">
                        {word}
                    </span>
                    <span aria-hidden="true" className="h-5 w-px bg-paper/20" />
                </span>
            ))}
        </div>
    );

    return (
        <div>
            {reduced ? (
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-5 md:px-10">
                    {lane.items.map((word) => (
                        <span key={word} className="font-display text-4xl font-bold uppercase leading-none tracking-tightest text-paper md:text-7xl">
                            {word}
                        </span>
                    ))}
                </div>
            ) : (
                <div
                    onPointerDown={onDown}
                    onPointerMove={onMove}
                    onPointerUp={onUp}
                    onPointerCancel={onUp}
                    className={`flex-1 touch-pan-y select-none cursor-grab active:cursor-grabbing overflow-hidden ${EDGE_MASK}`}
                >
                    <motion.div style={{ x, skewX }} className="flex w-max will-change-transform">
                        {[0, 1].map(copy)}
                    </motion.div>
                </div>
            )}
        </div>
    );
}

export default function Marquee() {
    const reduced = useReducedMotion();
    const sectionRef = useRef(null);
    const inView = useInView(sectionRef, { margin: "200px 0px" });

    const { scrollY } = useScroll();
    const velocity = useSpring(useVelocity(scrollY), { stiffness: 400, damping: 50 });
    const skewX = useTransform(velocity, [-2000, 0, 2000], [7, 0, -7]);   // leans into the scroll

    return (
        <motion.section
            ref={sectionRef}
            data-testid="marquee"
            aria-labelledby="marquee-title"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden border-y border-ink bg-ink pb-10 pt-12 text-paper md:pb-10 md:pt-16"
        >
            <h2 id="marquee-title" className="sr-only">Technical practice</h2>
            <TickerLane
                lane={LANE}
                active={inView}
                reduced={reduced}
                skewX={skewX}
                scrollVelocity={velocity}
            />
        </motion.section>
    );
}
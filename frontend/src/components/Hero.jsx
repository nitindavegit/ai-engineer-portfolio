import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import BlackHole from "./BlackHole";
import { getFrameSet, frameUrl, FRAME_COUNT } from "../config";

const letterVar = {
    hidden: { y: "115%", rotate: 6 },
    visible: (i) => ({
        y: "0%",
        rotate: 0,
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.06 + i * 0.045 },
    }),
};

const fade = {
    hidden: { opacity: 0, y: 18 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.9 + i * 0.12 },
    }),
};

function HeroLetters({ text, offset }) {
    return text.split("").map((c, i) => (
        <span
            key={i}
            className="inline-block overflow-hidden align-bottom pb-[0.05em] -mb-[0.05em]"
        >
            <motion.span
                variants={letterVar}
                custom={offset + i}
                className="inline-block will-change-transform"
            >
                {c}
            </motion.span>
        </span>
    ));
}

function FrameScrub({ progressRef, setName }) {
    const canvasRef = useRef(null);
    const wrapRef = useRef(null);
    const imagesRef = useRef([]);
    const frameIndexesRef = useRef([]);
    const drawnRef = useRef(-1);

    useEffect(() => {
        // first frames immediately so the hero isn't empty; bulk after load
        const connection = navigator.connection;
        const dataSaver =
            connection?.saveData ||
            connection?.effectiveType === "slow-2g" ||
            connection?.effectiveType === "2g";
        const stride = dataSaver ? 4 : 2;
        const frameIndexes = Array.from(
            { length: Math.ceil((FRAME_COUNT - 1) / stride) + 1 },
            (_, i) => Math.min(i * stride, FRAME_COUNT - 1)
        );
        const early = new Array(FRAME_COUNT);
        frameIndexesRef.current = frameIndexes;
        for (let i = 0; i < Math.min(8, frameIndexes.length); i++) {
            const frameIndex = frameIndexes[i];
            const im = new Image();
            im.fetchPriority = i === 0 ? "high" : "low";
            im.decoding = "async";
            im.src = frameUrl(setName, frameIndex);
            early[frameIndex] = im;
        }
        imagesRef.current = early;
        drawnRef.current = -1;
        let t;
        const begin = () => {
            t = setTimeout(() => {
                for (let i = 8; i < frameIndexes.length; i++) {
                    const frameIndex = frameIndexes[i];
                    const im = new Image();
                    im.fetchPriority = "low";
                    im.decoding = "async";
                    im.src = frameUrl(setName, frameIndex);
                    early[frameIndex] = im;
                }
            }, 500);
        };
        if (document.readyState === "complete") begin();
        else window.addEventListener("load", begin, { once: true });
        return () => {
            window.removeEventListener("load", begin);
            clearTimeout(t);
        };
    }, [setName]);

    useEffect(() => {
        let raf = 0;
        let running = false;
        const draw = () => {
            if (!running) return;
            const canvas = canvasRef.current;
            const wrap = wrapRef.current;
            if (canvas && wrap) {
                const p = progressRef.current;
                const frameIndexes = frameIndexesRef.current;
                const framePosition = Math.min(
                    frameIndexes.length - 1,
                    Math.max(0, Math.floor(p * frameIndexes.length))
                );
                const idx = frameIndexes[framePosition] ?? 0;
                const dpr = Math.min(window.devicePixelRatio, 1.75);
                const w = wrap.clientWidth;
                const h = wrap.clientHeight;
                const targetW = Math.round(w * dpr);
                const targetH = Math.round(h * dpr);
                const resized = canvas.width !== targetW || canvas.height !== targetH;
                if (resized) {
                    canvas.width = targetW;
                    canvas.height = targetH;
                }
                if ((idx !== drawnRef.current || resized) && w > 0 && h > 0) {
                    const img = imagesRef.current[idx];
                    if (img && img.complete && img.naturalWidth) {
                        const ctx = canvas.getContext("2d");
                        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                        ctx.clearRect(0, 0, w, h);
                        const ir = img.naturalWidth / img.naturalHeight;
                        const cr = w / h;
                        let dw, dh;
                        if (cr > ir) {
                            dw = w;
                            dh = w / ir;
                        } else {
                            dh = h;
                            dw = h * ir;
                        }
                        ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
                        drawnRef.current = idx;
                    }
                }
            }
            raf = requestAnimationFrame(draw);
        };
        const start = () => {
            if (running) return;
            running = true;
            raf = requestAnimationFrame(draw);
        };
        const stop = () => {
            running = false;
            cancelAnimationFrame(raf);
        };
        const io = new IntersectionObserver(
            ([entry]) => (entry.isIntersecting ? start() : stop()),
            { rootMargin: "100px 0px" }
        );
        io.observe(wrapRef.current);
        return () => {
            stop();
            io.disconnect();
        };
    }, [progressRef, setName]);

    return (
        <div ref={wrapRef} className="w-full h-full">
            <canvas
                ref={canvasRef}
                data-testid="hero-frames"
                className="portrait-merge w-full h-full block"
            />
        </div>
    );
}

export default function Hero({ ready }) {
    const state = ready ? "visible" : "hidden";
    const sectionRef = useRef(null);
    const progressRef = useRef(0);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });
    useEffect(
        () => scrollYProgress.on("change", (v) => (progressRef.current = v)),
        [scrollYProgress]
    );
    const setName = getFrameSet();

    // choreography: headline shrinks & fades while frames grow, then returns
    const titleScale = useTransform(scrollYProgress, [0, 0.42, 0.72, 1], [1, 0.6, 0.6, 1]);
    const titleOpacity = useTransform(scrollYProgress, [0, 0.32, 0.72, 1], [1, 0.16, 0.16, 1]);
    const titleX = useTransform(scrollYProgress, [0, 0.42, 0.72, 1], ["0vw", "-7vw", "-7vw", "0vw"]);
    const frameScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.22, 1.1]);

    // interactive frame tilt
    const rxc = useMotionValue(0);
    const ryc = useMotionValue(0);
    const rx = useSpring(rxc, { stiffness: 90, damping: 18 });
    const ry = useSpring(ryc, { stiffness: 90, damping: 18 });
    const onTilt = (e) => {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        ryc.set(((e.clientX - cx) / cx) * 2.6);
        rxc.set(-((e.clientY - cy) / cy) * 2.2);
    };

    return (
        <section id="top" ref={sectionRef} data-testid="hero" className="relative h-[230vh]">
            <div
                className="sticky top-0 h-svh flex flex-col justify-between overflow-hidden px-5 md:px-10 pt-20 md:pt-24"
                onMouseMove={onTilt}
                onMouseLeave={() => {
                    rxc.set(0);
                    ryc.set(0);
                }}
            >
                <div className="relative z-10">
                    <div className="mb-5 md:mb-7" />

                    <motion.div
                        style={{
                            scale: titleScale,
                            x: titleX,
                            opacity: titleOpacity,
                            transformOrigin: "left center",
                        }}
                        className="will-change-transform"
                    >
                        <motion.h1
                            initial="hidden"
                            animate={state}
                            className="hero-title relative z-10 font-display font-extrabold uppercase leading-[0.82] tracking-tightest text-[18vw] md:text-[17.5vw]"
                        >
                            <span className="block" data-testid="hero-line-ai">
                                <HeroLetters text="NITIN" offset={0} />
                                <motion.span
                                    variants={fade}
                                    custom={1}
                                    aria-hidden="true"
                                    className="relative inline-block align-middle -top-[1.2vw] ml-[clamp(0.5rem,2vw,1.5rem)] w-[clamp(3.5rem,16vw,4.5rem)] h-[clamp(2.5rem,10vw,3.5rem)] md:-top-[1.2vw] md:w-[clamp(3.5rem,4vw,4.5rem)] md:h-[clamp(2.5rem,2.8vw,3.5rem)]"
                                >
                                    <BlackHole className="absolute inset-0 m-auto block w-[clamp(5rem,24vw,7.5rem)] h-[clamp(3.125rem,15vw,4.6875rem)] md:w-[clamp(7.5rem,13vw,12rem)] md:h-[clamp(4.6875rem,8.125vw,7.5rem)]" />
                                </motion.span>
                            </span>
                            <span className="block" data-testid="hero-line-engineer">
                                <HeroLetters text="DAVE" offset={6} />
                                <span className="inline-block overflow-hidden align-bottom pb-[0.05em] -mb-[0.05em]">
                                    <motion.span variants={letterVar} custom={10} className="inline-block text-volt">
                                        .
                                    </motion.span>
                                </span>
                            </span>
                        </motion.h1>
                    </motion.div>

                    {/* scroll-scrubbed frame sequence — merges into paper, tilts with cursor, grows with scroll */}
                    <motion.div
                        style={{ rotateX: rx, rotateY: ry, scale: frameScale, transformPerspective: 1200 }}
                        className="pointer-events-none relative z-0 mt-6 mx-auto w-[min(100%,calc(52svh*3/4))] aspect-[3/4] md:mx-0 md:aspect-auto md:mt-0 md:absolute md:right-[2%] md:top-[5%] md:h-[88vh] md:w-[36vw] will-change-transform"
                        data-testid="hero-portrait"
                    >
                        <motion.div
                            initial={{ clipPath: "inset(100% 0% 0% 0%)", opacity: 0 }}
                            animate={ready ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 } : {}}
                            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.35 }}
                            className="w-full h-full"
                        >
                            <FrameScrub progressRef={progressRef} setName={setName} />
                        </motion.div>
                    </motion.div>
                </div>

                <div className="relative z-10 mt-6 md:mt-0">
                    <div className="flex flex-col md:flex-row md:items-end pb-4 md:pb-6">
                        <motion.p
                            variants={fade}
                            custom={2}
                            initial="hidden"
                            animate={state}
                            className="font-body text-sm md:text-base leading-relaxed max-w-xs text-ink/70"
                            data-testid="hero-subline"
                        >
                            AI Engineer. I build multi-agent systems and LLM
                            applications: contract analysis, AI hiring, autonomous
                            pipelines, with FastAPI backends.
                        </motion.p>
                    </div>
                </div>
            </div>
        </section>
    );
}
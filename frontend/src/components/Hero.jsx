import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import Asterisk from "./Asterisk";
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
    const drawnRef = useRef(-1);

    useEffect(() => {
        // first frames immediately so the hero isn't empty; bulk after load
        const early = new Array(FRAME_COUNT);
        for (let i = 0; i < 8; i++) {
            const im = new Image();
            im.src = frameUrl(setName, i);
            early[i] = im;
        }
        imagesRef.current = early;
        drawnRef.current = -1;
        let t;
        const begin = () => {
            t = setTimeout(() => {
                for (let i = 8; i < FRAME_COUNT; i++) {
                    const im = new Image();
                    im.src = frameUrl(setName, i);
                    early[i] = im;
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
        let raf;
        const draw = () => {
            const canvas = canvasRef.current;
            const wrap = wrapRef.current;
            if (canvas && wrap) {
                const p = progressRef.current;
                const idx = Math.min(
                    FRAME_COUNT - 1,
                    Math.max(0, Math.floor(p * FRAME_COUNT))
                );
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
        raf = requestAnimationFrame(draw);
        return () => cancelAnimationFrame(raf);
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
                className="sticky top-0 h-screen flex flex-col justify-between overflow-hidden px-5 md:px-10 pt-20 md:pt-24"
                onMouseMove={onTilt}
                onMouseLeave={() => {
                    rxc.set(0);
                    ryc.set(0);
                }}
            >
                <div className="relative z-10">
                    <motion.div
                        variants={fade}
                        custom={0}
                        initial="hidden"
                        animate={state}
                        className="flex items-center justify-between font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase mb-5 md:mb-7"
                    >
                        <span>Folio — Vol. 01</span>
                        <span className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-ink pulse-dot" />
                            Open to internships & full-time — '27
                        </span>
                    </motion.div>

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
                                <HeroLetters text="AI" offset={0} />
                                <span className="inline-block overflow-hidden align-bottom pb-[0.05em] -mb-[0.05em]">
                                    <motion.span variants={letterVar} custom={2} className="inline-block">
                                        <Asterisk className="w-[9vw] h-[9vw] md:w-[6vw] md:h-[6vw] ml-[1.5vw] -mt-[1vw] spin-slow" />
                                    </motion.span>
                                </span>
                            </span>
                            <span className="block" data-testid="hero-line-engineer">
                                <HeroLetters text="ENGINEER" offset={3} />
                                <span className="inline-block overflow-hidden align-bottom pb-[0.05em] -mb-[0.05em]">
                                    <motion.span variants={letterVar} custom={11} className="inline-block text-volt">
                                        .
                                    </motion.span>
                                </span>
                            </span>
                        </motion.h1>
                    </motion.div>

                    {/* scroll-scrubbed frame sequence — merges into paper, tilts with cursor, grows with scroll */}
                    <motion.div
                        style={{ rotateX: rx, rotateY: ry, scale: frameScale, transformPerspective: 1200 }}
                        className="pointer-events-none relative z-0 mt-6 w-full h-[42vh] md:mt-0 md:absolute md:right-[2%] md:top-[5%] md:h-[88vh] md:w-[36vw] will-change-transform"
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
                    <div className="flex flex-col md:flex-row md:items-end md:justify-start md:gap-16 gap-4 md:gap-8 pb-4 md:pb-6">
                        <motion.p
                            variants={fade}
                            custom={1}
                            initial="hidden"
                            animate={state}
                            data-testid="hero-tagline"
                            className="font-serifaccent italic text-xl md:text-2xl leading-snug max-w-md"
                        >
                            building machines
                            <br />
                            that think —
                        </motion.p>

                        <motion.p
                            variants={fade}
                            custom={2}
                            initial="hidden"
                            animate={state}
                            className="font-body text-sm md:text-base leading-relaxed max-w-xs text-ink/70"
                            data-testid="hero-subline"
                        >
                            I build multi-agent systems and LLM applications — contract
                            analysis, AI hiring, autonomous pipelines — with clean
                            backend engineering.
                        </motion.p>
                    </div>

                    <motion.div
                        variants={fade}
                        custom={3}
                        initial="hidden"
                        animate={state}
                        className="grid grid-cols-2 md:grid-cols-3 gap-3 border-t border-line py-3 md:py-4 font-mono text-[9px] md:text-[11px] tracking-[0.18em] uppercase"
                    >
                        <span data-testid="hero-meta-location">Surat → Hyderabad · Bengaluru · GIFT City</span>
                        <a
                            href="mailto:nitindave2111@gmail.com"
                            data-testid="hero-meta-email"
                            className="nav-link justify-self-start md:justify-self-center"
                        >
                            nitindave2111@gmail.com
                        </a>
                        <span className="hidden md:flex items-center gap-2 justify-self-end text-dim">
                            Scroll — the frames move
                            <span className="drift-down inline-block">↓</span>
                        </span>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
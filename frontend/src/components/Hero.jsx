import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import Asterisk from "./Asterisk";

const PORTRAIT =
    "https://static.prod-images.emergentagent.com/jobs/4c5c591a-b48f-48c9-b0be-80621eba5742/images/20cb3e17688005336bc032e14d9638a123472941d4ea6358846c609e536c2e95.jpeg";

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

export default function Hero({ ready }) {
    const state = ready ? "visible" : "hidden";
    const { scrollY } = useScroll();
    const yImg = useTransform(scrollY, [0, 900], [0, -90]);
    const yTitle = useTransform(scrollY, [0, 900], [0, 60]);

    // interactive photo tilt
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
        <section
            id="top"
            data-testid="hero"
            className="relative min-h-screen flex flex-col justify-between overflow-hidden px-5 md:px-10 pt-24 md:pt-28"
            onMouseMove={onTilt}
            onMouseLeave={() => {
                rxc.set(0);
                ryc.set(0);
            }}
        >
            <motion.div style={{ y: yTitle }} className="relative z-10">
                <motion.div
                    variants={fade}
                    custom={0}
                    initial="hidden"
                    animate={state}
                    className="flex items-center justify-between font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase mb-6 md:mb-10"
                >
                    <span>Folio — Vol. 01</span>
                    <span className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-ink pulse-dot" />
                        Open to AI engineering roles
                    </span>
                </motion.div>

                <motion.h1
                    initial="hidden"
                    animate={state}
                    className="relative z-10 font-display font-extrabold uppercase leading-[0.82] tracking-tightest text-[18vw] md:text-[17.5vw]"
                >
                    <span className="block" data-testid="hero-line-ai">
                        <HeroLetters text="AI" offset={0} />
                        <span className="inline-block overflow-hidden align-bottom pb-[0.05em] -mb-[0.05em]">
                            <motion.span
                                variants={letterVar}
                                custom={2}
                                className="inline-block"
                            >
                                <Asterisk className="w-[9vw] h-[9vw] md:w-[6vw] md:h-[6vw] ml-[1.5vw] -mt-[1vw] spin-slow" />
                            </motion.span>
                        </span>
                    </span>
                    <span className="block" data-testid="hero-line-engineer">
                        <HeroLetters text="ENGINEER" offset={3} />
                        <span className="inline-block overflow-hidden align-bottom pb-[0.05em] -mb-[0.05em]">
                            <motion.span
                                variants={letterVar}
                                custom={11}
                                className="inline-block text-volt"
                            >
                                .
                            </motion.span>
                        </span>
                    </span>
                </motion.h1>

                {/* portrait — merges into paper, tilts with cursor */}
                <motion.div
                    style={{ y: yImg, rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
                    className="pointer-events-none relative z-0 mt-10 md:mt-0 md:absolute md:right-[3%] md:top-[6%] md:h-[86vh] will-change-transform"
                    data-testid="hero-portrait"
                >
                    <motion.img
                        src={PORTRAIT}
                        alt="Portrait of Nitin Dave"
                        initial={{ clipPath: "inset(100% 0% 0% 0%)", opacity: 0 }}
                        animate={ready ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 } : {}}
                        transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.35 }}
                        className="portrait-merge mx-auto w-[72%] h-auto md:mx-0 md:w-auto md:h-full md:object-top select-none"
                        draggable={false}
                    />
                </motion.div>
            </motion.div>

            <div className="relative z-10 mt-10 md:mt-16">
                <div className="flex flex-col md:flex-row md:items-end md:justify-start md:gap-20 gap-6 md:gap-10 pb-6 md:pb-8">
                    <motion.p
                        variants={fade}
                        custom={1}
                        initial="hidden"
                        animate={state}
                        className="font-serifaccent italic text-2xl md:text-3xl leading-snug max-w-md"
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
                    className="grid grid-cols-2 md:grid-cols-3 gap-3 border-t border-line py-4 md:py-5 font-mono text-[9px] md:text-[11px] tracking-[0.18em] uppercase"
                >
                    <span data-testid="hero-meta-location">Based in Surat, India — works worldwide</span>
                    <a
                        href="mailto:nitindave2111@gmail.com"
                        data-testid="hero-meta-email"
                        className="nav-link justify-self-start md:justify-self-center"
                    >
                        nitindave2111@gmail.com
                    </a>
                    <span className="hidden md:flex items-center gap-2 justify-self-end text-dim">
                        Scroll to explore
                        <span className="drift-down inline-block">↓</span>
                    </span>
                </motion.div>
            </div>
        </section>
    );
}
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const PORTRAIT =
    "https://static.prod-images.emergentagent.com/jobs/4c5c591a-b48f-48c9-b0be-80621eba5742/images/20cb3e17688005336bc032e14d9638a123472941d4ea6358846c609e536c2e95.jpeg";

export default function TurnCard() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });

    const rotateY = useTransform(scrollYProgress, [0, 0.55], [0, 360]);
    const scale = useTransform(scrollYProgress, [0, 0.27, 0.55], [1, 1.07, 1]);
    const x = useTransform(scrollYProgress, [0.58, 0.78], ["0vw", "20vw"]);
    const txtOpacity = useTransform(scrollYProgress, [0.7, 0.85], [0, 1]);
    const txtX = useTransform(scrollYProgress, [0.7, 0.85], [48, 0]);

    return (
        <section
            ref={ref}
            data-testid="turn-card"
            className="relative h-[260vh]"
        >
            <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
                <motion.div
                    style={{
                        rotateY,
                        scale,
                        x,
                        transformPerspective: 1400,
                    }}
                    className="relative z-10 w-[58vw] max-w-[280px] md:max-w-[360px] aspect-[3/4] border border-line overflow-hidden bg-paper shadow-xl will-change-transform"
                    data-testid="turn-card-photo"
                >
                    <img
                        src={PORTRAIT}
                        alt="Nitin Dave"
                        className="w-full h-full object-cover grayscale contrast-[1.06] kenburns"
                        draggable={false}
                    />
                    <span className="absolute bottom-3 left-3 font-mono text-[9px] tracking-[0.2em] uppercase text-white/80 mix-blend-difference">
                        Nitin Dave — fig. 02
                    </span>
                </motion.div>

                <motion.div
                    style={{ opacity: txtOpacity, x: txtX }}
                    className="absolute z-0 left-5 md:left-[10%] bottom-[10%] md:bottom-auto md:top-[36%] max-w-[52vw] md:max-w-md"
                >
                    <p className="font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-4 md:mb-6">
                        Interlude — the person behind the agents
                    </p>
                    <h2 className="font-display font-extrabold uppercase tracking-tightest leading-[0.88] text-4xl md:text-7xl mb-4 md:mb-6">
                        Builder
                        <br />
                        first.
                    </h2>
                    <p className="font-body text-sm md:text-base leading-relaxed text-ink/70 max-w-xs">
                        Deep-learning courses at night, production FastAPI by day.
                        This page is the summary — the 33 repos are the story.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
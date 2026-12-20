import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { getFrameSet, frameUrl } from "../config";

const CARD_IMG = frameUrl(getFrameSet(), 99);

export default function TurnCard() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });

    const rotateY = useTransform(scrollYProgress, [0, 0.55], [0, 360]);
    const scale = useTransform(scrollYProgress, [0, 0.27, 0.55], [1, 1.07, 1]);
    const x = useTransform(scrollYProgress, [0.58, 0.78], ["0vw", "0vw"]);
    const txtOpacity = useTransform(scrollYProgress, [0.55, 0.72], [0, 1]);
    const txtX = useTransform(scrollYProgress, [0.55, 0.72], [48, 0]);

    return (
        <section
            ref={ref}
            data-testid="turn-card"
            className="relative h-[260vh]"
        >
            <div className="sticky top-0 h-screen overflow-hidden flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0 px-5 md:px-0">
                <motion.div
                    style={{
                        rotateY,
                        scale,
                        x,
                        transformPerspective: 1400,
                    }}
                    className="relative z-10 w-[58vw] max-w-[280px] md:max-w-[360px] aspect-[3/4] border border-line overflow-hidden bg-paper shadow-xl will-change-transform shrink-0"
                    data-testid="turn-card-photo"
                >
                    <img
                        src={CARD_IMG}
                        alt="Nitin Dave"
                        className="w-full h-full object-cover kenburns"
                        draggable={false}
                    />
                    <span className="absolute bottom-3 left-3 font-mono text-[9px] tracking-[0.2em] uppercase text-white/80 mix-blend-difference">
                        Nitin Dave
                    </span>
                </motion.div>

                <motion.div
                    style={{ opacity: txtOpacity, x: txtX }}
                    className="relative md:absolute z-0 left-0 md:left-[10%] md:top-[36%] w-full md:max-w-md text-center md:text-left"
                >
                    <h2 className="font-display font-extrabold uppercase tracking-tightest leading-[0.88] text-3xl md:text-7xl mb-3 md:mb-6">
                        Applied
                        <br />
                        Curiosity
                    </h2>
                    <p className="font-body text-sm md:text-base leading-relaxed text-ink/70 max-w-xs mx-auto md:mx-0">
                        Completed the DeepLearning.AI Deep Learning Specialization:
                        five courses covering neural networks, CNNs and sequence
                        models. Alongside it, I build multi-agent systems with
                        Google ADK and CrewAI.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
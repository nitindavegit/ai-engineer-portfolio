import { motion } from "framer-motion";

const lv = {
    hidden: { y: "115%", rotate: 4 },
    visible: (i) => ({
        y: "0%",
        rotate: 0,
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.04 + i * 0.035 },
    }),
};

export default function BigWord({ text, className = "", testid }) {
    return (
        <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            data-testid={testid}
            className={`font-display font-extrabold uppercase tracking-tightest leading-[0.82] ${className}`}
        >
            {text.split("").map((c, i) => (
                <span
                    key={i}
                    className="inline-block overflow-hidden align-bottom pb-[0.07em] -mb-[0.07em]"
                >
                    <motion.span
                        variants={lv}
                        custom={i}
                        className="inline-block will-change-transform"
                    >
                        {c === " " ? " " : c}
                    </motion.span>
                </span>
            ))}
        </motion.h2>
    );
}
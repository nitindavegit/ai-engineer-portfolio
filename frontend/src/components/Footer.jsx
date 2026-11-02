import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { scrollTo } from "./Nav";

export function MagneticButton({ children, className = "", ...props }) {
    const ref = useRef(null);
    const x = useSpring(useMotionValue(0), { stiffness: 150, damping: 14 });
    const y = useSpring(useMotionValue(0), { stiffness: 150, damping: 14 });

    const onMove = (e) => {
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - (rect.left + rect.width / 2)) * 0.35);
        y.set((e.clientY - (rect.top + rect.height / 2)) * 0.35);
    };
    const reset = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.button
            ref={ref}
            style={{ x, y }}
            onMouseMove={onMove}
            onMouseLeave={reset}
            className={className}
            {...props}
        >
            {children}
        </motion.button>
    );
}

const SOCIALS = [
    { label: "GitHub", href: "https://github.com/nitindavegit" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nitindave" },
    { label: "Resume", href: "/resume.pdf" },
];

const letterVar = {
    hidden: { y: "115%", rotate: 5 },
    visible: (i) => ({
        y: "0%",
        rotate: 0,
        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.05 + i * 0.045 },
    }),
};

function AnimatedLetters({ text, serif = false, testid }) {
    return (
        <span className="block" data-testid={testid}>
            {text.split("").map((c, i) => (
                <span
                    key={i}
                    className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
                >
                    <motion.span
                        variants={letterVar}
                        custom={i}
                        className={`inline-block will-change-transform ${serif ? "font-serifaccent italic normal-case tracking-normal font-normal" : ""}`}
                    >
                        {c === " " ? " " : c}
                    </motion.span>
                </span>
            ))}
        </span>
    );
}

export default function Footer() {
    return (
        <footer
            id="contact"
            data-testid="footer"
            className="px-5 md:px-10 pt-24 md:pt-40 pb-8 border-t border-line"
        >
            <div className="flex items-center gap-4 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-10 md:mb-16">
                <span className="text-volt">07</span>
                <span className="h-px flex-1 bg-line" />
                <span>Contact</span>
            </div>

            <div className="relative">
                <motion.h2
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    className="font-display font-extrabold uppercase tracking-tightest leading-[0.84] text-[17vw] md:text-[15vw]"
                >
                    <AnimatedLetters text="Let's build" testid="footer-line-0" />
                    <span className="flex items-baseline gap-[2vw]">
                        <AnimatedLetters text="something" serif testid="footer-line-1" />
                        <span className="text-volt">.</span>
                    </span>
                </motion.h2>

                <MagneticButton
                    data-testid="footer-email-btn"
                    onClick={() => (window.location.href = "mailto:nitindave2111@gmail.com")}
                    className="mt-8 ml-auto md:mt-0 md:absolute right-[4%] md:top-[30%] w-24 h-24 md:w-36 md:h-36 rounded-full bg-ink text-paper font-mono text-[10px] md:text-xs tracking-[0.18em] uppercase flex items-center justify-center gap-1 hover:scale-105 transition-transform duration-300"
                    aria-label="Email Nitin"
                >
                    Say hello
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </MagneticButton>
            </div>

            <p
                data-testid="footer-note"
                className="mt-8 md:mt-12 max-w-md font-body text-sm md:text-base leading-relaxed text-ink/60"
            >
                Graduating 2027 and open to AI engineering internships and junior
                roles. If you're building with LLMs and agents — write to me.
            </p>

            <div className="mt-16 md:mt-24 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-t border-line pt-6 font-mono text-[9px] md:text-[11px] tracking-[0.18em] uppercase">
                <span className="text-dim" data-testid="footer-copyright">
                    © 2026 Nitin Dave — Surat 21.17°N 72.83°E · +91 90237 34019
                </span>
                <div className="flex items-center gap-5 md:gap-7">
                    {SOCIALS.map((s) => (
                        <a
                            key={s.label}
                            href={s.href}
                            data-testid={`footer-social-${s.label.toLowerCase()}`}
                            target="_blank"
                            rel="noreferrer"
                            className="nav-link flex items-center gap-1"
                        >
                            {s.label}
                            <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
                        </a>
                    ))}
                </div>
                <button
                    data-testid="back-to-top"
                    onClick={() => scrollTo(0)}
                    className="nav-link self-start md:self-auto"
                >
                    Back to top ↑
                </button>
            </div>
        </footer>
    );
}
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
    { label: "GitHub", href: "https://github.com/arjunnair" },
    { label: "LinkedIn", href: "https://linkedin.com/in/arjunnair" },
    { label: "X", href: "https://x.com/arjunnair_ai" },
    { label: "Resume", href: "#contact" },
];

export default function Footer() {
    return (
        <footer
            id="contact"
            data-testid="footer"
            className="px-5 md:px-10 pt-24 md:pt-40 pb-8 border-t border-line"
        >
            <div className="flex items-center gap-4 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-10 md:mb-16">
                <span>06</span>
                <span className="h-px flex-1 bg-line" />
                <span>Contact</span>
            </div>

            <div className="relative">
                <h2 className="font-display font-extrabold uppercase tracking-tightest leading-[0.84] text-[17vw] md:text-[14vw]">
                    {["Let's build", "something"].map((line, li) => (
                        <motion.span
                            key={line}
                            className="block overflow-hidden pb-[0.06em]"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.6 }}
                        >
                            <motion.span
                                data-testid={`footer-line-${li}`}
                                variants={{
                                    hidden: { y: "110%" },
                                    visible: {
                                        y: "0%",
                                        transition: {
                                            duration: 1,
                                            delay: li * 0.12,
                                            ease: [0.76, 0, 0.24, 1],
                                        },
                                    },
                                }}
                                className="block"
                            >
                                {li === 1 ? (
                                    <>
                                        <span className="font-serifaccent italic normal-case tracking-normal">
                                            {line.split(" ")[0]}
                                        </span>{" "}
                                        {line.split(" ")[1]}
                                        <span className="text-dim">.</span>
                                    </>
                                ) : (
                                    line
                                )}
                            </motion.span>
                        </motion.span>
                    ))}
                </h2>

                <MagneticButton
                    data-testid="footer-email-btn"
                    onClick={() => (window.location.href = "mailto:hello@arjunnair.ai")}
                    className="mt-8 ml-auto md:mt-0 md:absolute right-[4%] md:top-[30%] w-24 h-24 md:w-36 md:h-36 rounded-full bg-ink text-paper font-mono text-[10px] md:text-xs tracking-[0.18em] uppercase flex items-center justify-center gap-1 hover:scale-105 transition-transform duration-300"
                    aria-label="Email Arjun"
                >
                    Say hello
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </MagneticButton>
            </div>

            <p
                data-testid="footer-note"
                className="mt-8 md:mt-12 max-w-md font-body text-sm md:text-base leading-relaxed text-ink/60"
            >
                Currently taking on a small number of engagements for late 2025.
                If you're shipping AI and it needs to actually work — write to me.
            </p>

            <div className="mt-16 md:mt-24 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-t border-line pt-6 font-mono text-[9px] md:text-[11px] tracking-[0.18em] uppercase">
                <span className="text-dim" data-testid="footer-copyright">
                    © 2025 Arjun Nair — Bengaluru 12.97°N 77.59°E
                </span>
                <div className="flex items-center gap-5 md:gap-7">
                    {SOCIALS.map((s) => (
                        <a
                            key={s.label}
                            href={s.href}
                            data-testid={`footer-social-${s.label.toLowerCase()}`}
                            target={s.href.startsWith("http") ? "_blank" : undefined}
                            rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                            className="nav-link flex items-center gap-1"
                            onClick={
                                s.href === "#contact"
                                    ? (e) => e.preventDefault()
                                    : undefined
                            }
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
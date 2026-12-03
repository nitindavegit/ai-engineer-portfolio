import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, FileText } from "lucide-react";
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

const XIcon = ({ className = "w-4 h-4" }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M5 5l14 14M19 5L5 19" />
    </svg>
);

const KaggleIcon = ({ className = "w-4 h-4" }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 4v16M7 13l8-9M9.5 14.5L17 21" />
    </svg>
);

const SOCIALS = [
    { label: "GitHub", href: "https://github.com/nitindavegit", Icon: Github },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nitindave", Icon: Linkedin },
    { label: "X", href: "https://x.com/NitinDave77", Icon: XIcon },
    { label: "Kaggle", href: "https://www.kaggle.com/nitindave", Icon: KaggleIcon },
    { label: "Resume", href: "/resume.pdf", Icon: FileText },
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

const inputCls =
    "w-full bg-transparent border-b border-line focus:border-ink outline-none py-3 font-body text-sm placeholder:text-dim transition-colors duration-300";

function ContactForm() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState("idle");

    const submit = async (e) => {
        e.preventDefault();
        if (status === "sending") return;
        setStatus("sending");
        try {
            const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            if (!res.ok) throw new Error("failed");
            setStatus("sent");
            setForm({ name: "", email: "", message: "" });
        } catch {
            setStatus("error");
        }
    };

    return (
        <form
            onSubmit={submit}
            data-testid="contact-form"
            className="mt-14 md:mt-20 grid md:grid-cols-12 gap-8 md:gap-10 border-t border-line pt-10"
        >
            <div className="md:col-span-4">
                <p className="font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-3">
                    Or write it here —
                </p>
                <p className="font-body text-sm text-ink/60 leading-relaxed max-w-xs">
                    Lands straight in my inbox. No middlemen, no forms-into-the-void.
                </p>
            </div>

            <div className="md:col-span-8 grid gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-dim">
                        Name
                        <input
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            data-testid="contact-name-input"
                            placeholder="Ada Lovelace"
                            className={inputCls}
                        />
                    </label>
                    <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-dim">
                        Email
                        <input
                            required
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            data-testid="contact-email-input"
                            placeholder="you@company.com"
                            className={inputCls}
                        />
                    </label>
                </div>
                <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-dim">
                    Message
                    <textarea
                        required
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        data-testid="contact-message-input"
                        placeholder="We're building with LLMs and —"
                        className={`${inputCls} resize-none`}
                    />
                </label>
                <div className="flex items-center justify-between gap-6">
                    <span
                        data-testid="contact-status"
                        className={`font-mono text-[10px] tracking-[0.18em] uppercase ${status === "sent" ? "text-volt" : "text-dim"}`}
                    >
                        {status === "sending" && "Sending…"}
                        {status === "sent" && "✓ Received — I'll reply soon"}
                        {status === "error" && "Something failed — email me directly"}
                    </span>
                    <MagneticButton
                        type="submit"
                        data-testid="contact-submit-btn"
                        className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-ink text-paper font-mono text-[10px] tracking-[0.18em] uppercase flex items-center justify-center gap-1 hover:bg-volt transition-colors duration-300 shrink-0"
                        aria-label="Send message"
                    >
                        Send
                        <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                    </MagneticButton>
                </div>
            </div>
        </form>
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
                <span className="text-volt">06</span>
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
            </div>

            <p
                data-testid="footer-note"
                className="mt-8 md:mt-12 max-w-md font-body text-sm md:text-base leading-relaxed text-ink/60"
            >
                Graduating 2027 — open to internships and full-time AI engineering
                roles across Hyderabad, Bengaluru, GIFT City and other major hubs.
            </p>

            <ContactForm />

            <div className="mt-16 md:mt-24 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-t border-line pt-6">
                <span
                    className="text-dim font-mono text-[9px] md:text-[11px] tracking-[0.18em] uppercase"
                    data-testid="footer-copyright"
                >
                    © 2026 Nitin Dave — Surat 21.17°N 72.83°E
                </span>
                <div className="flex items-center gap-3 md:gap-4">
                    {SOCIALS.map((s) => (
                        <a
                            key={s.label}
                            href={s.href}
                            data-testid={`footer-social-${s.label.toLowerCase()}`}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={s.label}
                            title={s.label}
                            className="w-10 h-10 rounded-full border border-line flex items-center justify-center transition-colors duration-300 hover:bg-ink hover:text-paper hover:border-ink"
                        >
                            <s.Icon className="w-4 h-4" />
                        </a>
                    ))}
                </div>
                <button
                    data-testid="back-to-top"
                    onClick={() => scrollTo(0)}
                    className="nav-link self-start md:self-auto font-mono text-[9px] md:text-[11px] tracking-[0.18em] uppercase"
                >
                    Back to top ↑
                </button>
            </div>
        </footer>
    );
}
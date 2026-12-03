import { useEffect, useState } from "react";
import LogoMark3D from "./LogoMark3D";

const LINKS = [
    { label: "About", href: "#about" },
    { label: "Work", href: "#works" },
    { label: "Field", href: "#field" },
    { label: "Contact", href: "#contact" },
];

export function scrollTo(target) {
    if (window.__lenis) window.__lenis.scrollTo(target, { duration: 1.5 });
    else if (typeof target === "number") window.scrollTo(0, target);
    else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
}

export default function Nav() {
    const [time, setTime] = useState("");

    useEffect(() => {
        const fmt = () =>
            setTime(
                new Intl.DateTimeFormat("en-GB", {
                    timeZone: "Asia/Kolkata",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: false,
                }).format(new Date())
            );
        fmt();
        const id = setInterval(fmt, 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <>
            {/* 3D cobalt mark lives outside the blended header so it keeps its color */}
            <div className="fixed top-[11px] md:top-[13px] left-5 md:left-10 z-[86] pointer-events-none">
                <LogoMark3D size={36} />
            </div>

            <header
                data-testid="nav"
                className="fixed top-0 left-0 right-0 z-[85] mix-blend-difference text-white"
            >
                <nav className="flex items-center justify-between px-5 md:px-10 py-4 md:py-5">
                    <button
                        data-testid="nav-home-btn"
                        onClick={() => scrollTo(0)}
                        className="flex items-center pl-12 font-mono text-[11px] md:text-xs tracking-[0.2em] uppercase"
                        aria-label="Back to top"
                    >
                        <span>Nitin Dave</span>
                    </button>

                    <div className="hidden md:flex items-center gap-8 font-mono text-[11px] tracking-[0.2em] uppercase">
                        {LINKS.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                data-testid={`nav-link-${l.label.toLowerCase()}`}
                                className="nav-link"
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollTo(l.href);
                                }}
                            >
                                {l.label}
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] uppercase">
                        <span data-testid="nav-clock" className="hidden sm:inline text-white/70">
                            IST {time}
                        </span>
                        <a
                            href="#contact"
                            data-testid="nav-contact-mobile"
                            className="md:hidden"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollTo("#contact");
                            }}
                        >
                            Contact
                        </a>
                    </div>
                </nav>
            </header>
        </>
    );
}
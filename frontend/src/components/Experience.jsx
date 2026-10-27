import { motion } from "framer-motion";

const ROLES = [
    {
        years: "2023 — Now",
        role: "Lead AI Engineer",
        org: "Nexus Labs",
        note: "Scaling a multi-agent platform to 40M daily inferences.",
    },
    {
        years: "2021 — 2023",
        role: "Senior ML Engineer",
        org: "Datatrail",
        note: "Built the retrieval stack powering search for 2M users.",
    },
    {
        years: "2019 — 2021",
        role: "ML Engineer",
        org: "Foghorn AI",
        note: "Shipped computer-vision quality control across 14 factories.",
    },
    {
        years: "2017 — 2019",
        role: "Software Engineer",
        org: "Kite & Co.",
        note: "Learned that boring code ships best.",
    },
];

export default function Experience() {
    return (
        <section
            id="experience"
            data-testid="experience"
            className="px-5 md:px-10 py-24 md:py-40"
        >
            <div className="flex items-center gap-4 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-10 md:mb-16">
                <span>05</span>
                <span className="h-px flex-1 bg-line" />
                <span>Experience</span>
            </div>

            <div className="border-b border-line">
                {ROLES.map((r, i) => (
                    <motion.div
                        key={r.org}
                        data-testid={`experience-row-${i}`}
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                            duration: 0.7,
                            delay: i * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="group grid grid-cols-12 gap-2 md:gap-6 items-baseline border-t border-line py-7 md:py-9 px-2 md:px-4 -mx-2 md:-mx-4 transition-colors duration-300 hover:bg-mute"
                    >
                        <span className="col-span-12 md:col-span-3 font-mono text-[10px] md:text-xs tracking-[0.18em] uppercase text-dim">
                            {r.years}
                        </span>
                        <h3 className="col-span-12 md:col-span-5 font-display font-bold uppercase tracking-tightest text-2xl md:text-5xl leading-none transition-transform duration-500 group-hover:translate-x-2">
                            {r.role}
                        </h3>
                        <p className="col-span-9 md:col-span-3 font-body text-sm text-ink/60">
                            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink block mb-1">
                                {r.org}
                            </span>
                            {r.note}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
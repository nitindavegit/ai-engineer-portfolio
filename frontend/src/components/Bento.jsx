import { motion } from "framer-motion";
import BigWord from "./BigWord";

const CELLS = [
    {
        n: "01",
        title: "Multi-Agent Systems",
        desc: "Root-orchestrator patterns, agents as tools, shared session state — ADK and CrewAI pipelines that actually complete.",
        tags: "Google ADK · CrewAI · Tool Calling",
        span: "md:col-span-7",
        min: "md:min-h-[320px]",
    },
    {
        n: "02",
        title: "LLM Applications",
        desc: "Prompt engineering, structured JSON output and grounded follow-up Q&A over real documents.",
        tags: "Gemini 2.5 · Prompt Engineering",
        span: "md:col-span-5",
        min: "md:min-h-[320px]",
    },
    {
        n: "03",
        title: "Backend Engineering",
        desc: "FastAPI services with JWT auth, SQLAlchemy models and Alembic migrations.",
        tags: "FastAPI · PostgreSQL · JWT",
        span: "md:col-span-4",
        min: "md:min-h-[260px]",
    },
    {
        n: "04",
        title: "Deep Learning",
        desc: "TensorFlow through CNNs, RNN/LSTMs and transformers — full DL Specialization.",
        tags: "TensorFlow · CNN · Transformers",
        span: "md:col-span-4",
        min: "md:min-h-[260px]",
    },
    {
        n: "05",
        title: "Frontend & Mobile",
        desc: "React dashboards and Flutter apps that make the AI feel friendly.",
        tags: "React · Flutter · Dart",
        span: "md:col-span-4",
        min: "md:min-h-[260px]",
    },
];

export default function Bento() {
    return (
        <section
            id="capabilities"
            data-testid="capabilities"
            className="px-5 md:px-10 py-24 md:py-40"
        >
            <div className="flex items-center gap-4 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-6 md:mb-8">
                <span className="text-volt">05</span>
                <span className="h-px flex-1 bg-line" />
                <span>Capabilities</span>
            </div>

            <BigWord
                text="Stack"
                testid="bento-heading"
                className="text-[22vw] md:text-[12vw] mb-10 md:mb-16"
            />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
                {CELLS.map((c, i) => (
                    <motion.div
                        key={c.n}
                        data-testid={`capability-cell-${c.n}`}
                        initial={{ opacity: 0, y: 32 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.7,
                            delay: (i % 3) * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`group border border-line p-7 md:p-10 flex flex-col justify-between ${c.span} ${c.min} transition-colors duration-500 hover:bg-ink hover:text-paper`}
                    >
                        <div className="flex items-start justify-between">
                            <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-dim group-hover:text-volt">
                                /{c.n}
                            </span>
                            <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-volt opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                ●
                            </span>
                        </div>
                        <div className="mt-16 md:mt-24">
                            <h3 className="font-display font-bold uppercase tracking-tightest text-2xl md:text-4xl leading-[0.95]">
                                {c.title}
                            </h3>
                            <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-ink/60 group-hover:text-paper/70">
                                {c.desc}
                            </p>
                            <p className="mt-5 font-mono text-[9px] md:text-[10px] tracking-[0.18em] uppercase text-dim group-hover:text-paper/50">
                                {c.tags}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
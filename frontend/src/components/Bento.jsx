import { motion } from "framer-motion";

const CELLS = [
    {
        n: "01",
        title: "LLM Systems & Agents",
        desc: "Tool-calling, structured output, multi-agent graphs and the evals that keep them honest.",
        tags: "Python · LangGraph · vLLM",
        span: "md:col-span-7",
        min: "md:min-h-[320px]",
    },
    {
        n: "02",
        title: "Retrieval / RAG",
        desc: "Hybrid search, reranking and chunking strategies tuned per corpus — not per hype cycle.",
        tags: "Qdrant · BM25 · Rerankers",
        span: "md:col-span-5",
        min: "md:min-h-[320px]",
    },
    {
        n: "03",
        title: "Fine-tuning",
        desc: "LoRA, DPO and distillation when prompting stops being enough.",
        tags: "LoRA · DPO · Axolotl",
        span: "md:col-span-4",
        min: "md:min-h-[260px]",
    },
    {
        n: "04",
        title: "MLOps & Inference",
        desc: "Quantized serving, autoscaling GPU fleets, p99 budgets enforced in CI.",
        tags: "vLLM · Triton · K8s",
        span: "md:col-span-4",
        min: "md:min-h-[260px]",
    },
    {
        n: "05",
        title: "Multimodal",
        desc: "Vision-language pipelines, speech in and out, embeddings that actually embed.",
        tags: "CLIP · Whisper · SigLIP",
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
            <div className="flex items-center gap-4 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim mb-10 md:mb-16">
                <span>04</span>
                <span className="h-px flex-1 bg-line" />
                <span>Capabilities</span>
            </div>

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
                            <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-dim group-hover:text-paper/60">
                                /{c.n}
                            </span>
                            <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-dim opacity-0 group-hover:opacity-100 transition-opacity duration-500">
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
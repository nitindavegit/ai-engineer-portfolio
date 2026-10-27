import Asterisk from "./Asterisk";

const ITEMS = [
    "Large Language Models",
    "Neural Networks",
    "Retrieval Augmented Generation",
    "Multi-Agent Systems",
    "Computer Vision",
    "MLOps",
];

export default function Marquee() {
    const row = (ariaHidden) => (
        <div
            aria-hidden={ariaHidden || undefined}
            className="flex items-center shrink-0"
        >
            {ITEMS.map((item) => (
                <span
                    key={item + (ariaHidden ? "-b" : "-a")}
                    className="flex items-center gap-8 md:gap-14 pr-8 md:pr-14"
                >
                    <span className="font-display font-bold uppercase tracking-tightest text-3xl md:text-6xl whitespace-nowrap">
                        {item}
                    </span>
                    <Asterisk className="w-5 h-5 md:w-8 md:h-8 text-dim shrink-0" />
                </span>
            ))}
        </div>
    );

    return (
        <section
            data-testid="marquee"
            className="border-y border-line py-6 md:py-10 overflow-hidden"
        >
            <div className="flex w-max marquee-track">
                {row(false)}
                {row(true)}
            </div>
        </section>
    );
}
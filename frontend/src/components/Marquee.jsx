import Asterisk from "./Asterisk";

const ITEMS = [
    "Deep Learning",
    "PyTorch",
    "CNN",
    "RNN",
    "LSTM",
    "Neural Networks",
    "Multi-Agent Systems",
    "Google ADK",
    "LLM Applications",
    "CrewAI",
    "FastAPI",
    "Transformers",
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
                    <span className="font-display font-bold uppercase tracking-tightest text-4xl md:text-7xl whitespace-nowrap">
                        {item}
                    </span>
                    <Asterisk className="w-5 h-5 md:w-8 md:h-8 text-volt shrink-0" />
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
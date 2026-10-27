export default function Asterisk({ className = "w-4 h-4" }) {
    return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
            <g stroke="currentColor" strokeWidth="3.6" strokeLinecap="round">
                <line x1="16" y1="4" x2="16" y2="28" />
                <line x1="5.6" y1="10" x2="26.4" y2="22" />
                <line x1="26.4" y1="10" x2="5.6" y2="22" />
            </g>
        </svg>
    );
}
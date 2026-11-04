/** @type {import('tailwindcss').Config} */
module.exports = {
    blocklist: ["overline"],
    darkMode: ["class"],
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./public/index.html"
    ],
    theme: {
        extend: {
            colors: {
                ink: "#050505",
                paper: "#faf7f3",
                line: "#e9e3dc",
                mute: "#f2ede6",
                dim: "#8a8a86",
                volt: "#2E2EFF"
            },
            fontFamily: {
                display: ['"Cabinet Grotesk"', 'ui-sans-serif', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
                body: ['Manrope', 'ui-sans-serif', 'sans-serif'],
                serifaccent: ['"Instrument Serif"', 'Georgia', 'serif']
            },
            letterSpacing: {
                tightest: '-0.045em'
            }
        }
    },
    plugins: [require("tailwindcss-animate")],
};
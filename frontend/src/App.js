import { useEffect, useState, Component } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import Lenis from "lenis";
import "./App.css";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import TurnCard from "./components/TurnCard";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Works from "./components/Works";
import NeuralField from "./components/NeuralField";
import BlurWords from "./components/BlurWords";
import Bento from "./components/Bento";
import BentoRadical from "./components/BentoRadical";
import Experience from "./components/Experience";
import ExperienceRadical from "./components/ExperienceRadical";
import Footer from "./components/Footer";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    render() {
        if (this.state.hasError)
            return (
                <div className="min-h-screen flex items-center justify-center font-mono text-xs tracking-[0.2em] uppercase">
                    Something broke — refresh.
                </div>
            );
        return this.props.children;
    }
}

function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    return (
        <motion.div
            data-testid="scroll-progress"
            style={{ scaleX: scrollYProgress }}
            className="fixed top-0 left-0 right-0 h-[2px] bg-volt z-[90] origin-left"
        />
    );
}

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const lenis = new Lenis({ lerp: 0.05, smoothWheel: true });
        window.__lenis = lenis;
        let raf = (t) => {
            lenis.raf(t);
            requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
        return () => {
            cancelAnimationFrame(raf);
            lenis.destroy();
            window.__lenis = null;
        };
    }, []);

    useEffect(() => {
        document.body.style.overflow = loading ? "hidden" : "";
        if (window.__lenis) loading ? window.__lenis.stop() : window.__lenis.start();
    }, [loading]);

    return (
        <ErrorBoundary>
            <div className="bg-paper text-ink font-body" data-testid="app-root">
                <Cursor />
                <div className="grain" aria-hidden="true" />
                <ScrollProgress />
                <Nav />

                <main>
                    <Hero ready={!loading} />
                    <TurnCard />
                    <Marquee />
                    <About />
                    <Works />
                    <NeuralField />
                    <BlurWords />
                    <BentoRadical />
                    <ExperienceRadical />
                </main>
                <Footer />

                <AnimatePresence>
                    {loading && <Preloader onDone={() => setLoading(false)} />}
                </AnimatePresence>
            </div>
        </ErrorBoundary>
    );
}

export default App;
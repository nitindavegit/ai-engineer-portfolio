import { useEffect, useState } from "react";

/* true at md (768px) and up. used where framer-motion values must differ per breakpoint */
export function useIsDesktop() {
    const query = "(min-width: 768px)";
    const [isDesktop, setIsDesktop] = useState(() =>
        typeof window !== "undefined" && window.matchMedia
            ? window.matchMedia(query).matches
            : true
    );
    useEffect(() => {
        const mq = window.matchMedia(query);
        const onChange = (e) => setIsDesktop(e.matches);
        setIsDesktop(mq.matches);
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);
    return isDesktop;
}

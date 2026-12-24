export const FRAME_COUNT = 117;

// Dev toggle: override with ?set=v1 or ?set=v3 in the URL. Default lives here.
export const DEFAULT_FRAME_SET = "v3";

export function getFrameSet() {
    if (typeof window === "undefined") return DEFAULT_FRAME_SET;
    const p = new URLSearchParams(window.location.search).get("set");
    return p === "v1" || p === "v3" ? p : DEFAULT_FRAME_SET;
}

export const frameUrl = (set, i) => {
    const extension = set === "v3" ? "webp" : "jpg";
    return `/frames/${set}/ezgif-frame-${String(i + 1).padStart(3, "0")}.${extension}`;
};
import { useEffect, useRef } from "react";

/*
  Live black hole with a Saturn-style ring, drawn on a plain 2D canvas
  (no three.js, no images), so it costs almost nothing to load or run.

  - ~2k particles orbit on Keplerian speeds (inner edge fast, outer slow)
  - the ring has gaps, like Saturn's Cassini division
  - the far side of the disk is "lensed" over the top (and faintly under)
    the hole, the way light bends in Interstellar
  - the approaching side of the ring is brighter (Doppler beaming)
  - the tilt follows the cursor; it also breathes on its own
  - pauses off-screen, respects prefers-reduced-motion
*/

// Logical canvas size, in "shadow radius" units (the black disc has radius 1)
const W = 8;
const H = 5;
const R_IN = 1.55;
const R_OUT = 3.55;

// [from, to, share of particles] with gaps in between
const BANDS = [
    [1.55, 2.15, 0.36],
    [2.23, 2.94, 0.4],
    [3.04, 3.55, 0.24],
];

// hot amber at the inner edge -> orange -> magenta -> brand cobalt on the outside
const RAMP = [
    [0.0, [255, 176, 64]],
    [0.34, [255, 92, 38]],
    [0.66, [206, 40, 118]],
    [1.0, [46, 46, 255]],
];
const BUCKETS = 28;

function rampAt(u) {
    for (let i = 1; i < RAMP.length; i++) {
        if (u <= RAMP[i][0]) {
            const [u0, c0] = RAMP[i - 1];
            const [u1, c1] = RAMP[i];
            const k = (u - u0) / (u1 - u0);
            return c0.map((v, j) => Math.round(v + (c1[j] - v) * k));
        }
    }
    return RAMP[RAMP.length - 1][1];
}

const COLORS = Array.from({ length: BUCKETS }, (_, b) => {
    const [r, g, bl] = rampAt((b + 0.5) / BUCKETS);
    return `rgb(${r},${g},${bl})`;
});

function mulberry32(seed) {
    let a = seed;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function buildParticles(count) {
    const rnd = mulberry32(11);
    const list = [];
    BANDS.forEach(([a, b, share], bi) => {
        const k = bi === BANDS.length - 1 ? count - list.length : Math.round(count * share);
        for (let j = 0; j < k; j++) {
            const f = Math.pow(rnd(), 1.2); // a little denser toward each band's inner edge
            const r = a + (b - a) * f;
            const u = (r - R_IN) / (R_OUT - R_IN);
            const hot = rnd() < 0.05;
            list.push({
                r,
                u,
                th: rnd() * Math.PI * 2,
                om: 2.2 / Math.pow(r, 1.5), // Kepler: faster closer in
                sz: 0.03 + 0.04 * Math.pow(rnd(), 3) + (hot ? 0.035 : 0),
                al: hot ? 1 : 0.5 + 0.5 * rnd(),
                jit: (rnd() - 0.5) * 0.04,
                b: Math.min(BUCKETS - 1, Math.floor(u * BUCKETS)),
            });
        }
    });
    list.sort((p, q) => p.r - q.r); // sorted by radius = sorted by colour bucket
    const n = list.length;
    const P = {
        n,
        U: new Float32Array(n),
        TH: new Float32Array(n),
        OM: new Float32Array(n),
        R: new Float32Array(n),
        SZ: new Float32Array(n),
        AL: new Float32Array(n),
        JIT: new Float32Array(n),
        B: new Uint8Array(n),
        X: new Float32Array(n),
        Y: new Float32Array(n),
        AX: new Float32Array(n),
        AY: new Float32Array(n),
        BY: new Float32Array(n),
        BEAM: new Float32Array(n),
        FAR: new Uint8Array(n),
    };
    list.forEach((p, i) => {
        P.U[i] = p.u;
        P.TH[i] = p.th;
        P.OM[i] = p.om;
        P.R[i] = p.r;
        P.SZ[i] = p.sz;
        P.AL[i] = p.al;
        P.JIT[i] = p.jit;
        P.B[i] = p.b;
    });
    return P;
}

export default function BlackHole({ className = "" }) {
    const ref = useRef(null);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext("2d");
        if (!ctx) return undefined;

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const P = buildParticles(window.innerWidth < 768 ? 1700 : 2800);

        let cssW = 0;
        let cssH = 0;
        let raf = 0;
        let running = false;
        let visible = true;
        const t0 = performance.now();

        // view angles: tilt = how far the ring is opened up, roll = Saturn-style slant
        const BASE_TILT = 0.13;
        const BASE_ROLL = -0.12;
        let tilt = BASE_TILT;
        let roll = BASE_ROLL;
        let tiltTarget = BASE_TILT;
        let rollTarget = BASE_ROLL;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            cssW = canvas.clientWidth;
            cssH = canvas.clientHeight;
            if (!cssW || !cssH) return;
            canvas.width = Math.round(cssW * dpr);
            canvas.height = Math.round(cssH * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (!running) draw(reduced ? 2.2 : (performance.now() - t0) / 1000);
        };

        function draw(t) {
            if (!cssW || !cssH) return;
            const w = cssW;
            const h = cssH;
            const u = w / W;
            const cx = w / 2;
            const cy = h / 2;
            const st = Math.sin(tilt);
            const ct = Math.cos(tilt);
            const sr = Math.sin(roll);
            const cr = Math.cos(roll);
            const { n, U, TH, OM, R, SZ, AL, JIT, B, X, Y, AX, AY, BY, BEAM, FAR } = P;

            // 1) project every particle (and its lensed images when it is on the far side)
            for (let i = 0; i < n; i++) {
                const th = TH[i] + OM[i] * t;
                const c = Math.cos(th);
                const s = Math.sin(th);
                const x = R[i] * c;
                const z = R[i] * s;
                const y = z * st + JIT[i] * ct;
                X[i] = cx + (x * cr - y * sr) * u;
                Y[i] = cy + (x * sr + y * cr) * u;
                BEAM[i] = 0.4 + 0.8 * (0.5 + 0.5 * c); // approaching side glows
                if (z < 0) {
                    FAR[i] = 1;
                    const k = -s; // |sin| of the far-side angle
                    const hTop = (1.13 + 0.46 * U[i]) * k;
                    const ayTop = -hTop;
                    AX[i] = cx + (x * cr - ayTop * sr) * u;
                    AY[i] = cy + (x * sr + ayTop * cr) * u;
                    const hBot = (1.05 + 0.34 * U[i]) * k;
                    BY[i] = cy + (x * sr + hBot * cr) * u;
                } else {
                    FAR[i] = 0;
                }
            }

            ctx.clearRect(0, 0, w, h);

            // 2) soft heat glow under everything
            const glow = ctx.createRadialGradient(cx, cy, u * 0.95, cx, cy, u * 2.1);
            glow.addColorStop(0, "rgba(255,118,40,0.42)");
            glow.addColorStop(0.22, "rgba(255,90,40,0.18)");
            glow.addColorStop(1, "rgba(255,90,40,0)");
            ctx.globalAlpha = 1;
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(cx, cy, u * 2.1, 0, Math.PI * 2);
            ctx.fill();

            // 3) far side of the ring, seen only as light bent over the top (and faintly under) the hole
            let last = -1;
            for (let i = 0; i < n; i++) {
                if (!FAR[i]) continue;
                if (B[i] !== last) {
                    ctx.fillStyle = COLORS[B[i]];
                    last = B[i];
                }
                const a = Math.min(1, AL[i] * BEAM[i]);
                const sz = Math.max(0.9, SZ[i] * u);
                const hs = sz / 2;
                ctx.globalAlpha = a;
                ctx.fillRect(AX[i] - hs, AY[i] - hs, sz, sz);
                if (U[i] < 0.45) {
                    ctx.globalAlpha = a * 0.55;
                    ctx.fillRect(AX[i] - hs, BY[i] - hs, sz, sz);
                }
            }

            // 4) the black hole itself + a thin photon ring
            ctx.globalAlpha = 1;
            ctx.fillStyle = "#050505";
            ctx.beginPath();
            ctx.arc(cx, cy, u, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = Math.max(1, u * 0.05);
            ctx.strokeStyle = "rgba(255,190,110,1)";
            ctx.beginPath();
            ctx.arc(cx, cy, u * 1.035, 0, Math.PI * 2);
            ctx.stroke();

            // 5) near side of the ring passes in front of the hole
            last = -1;
            for (let i = 0; i < n; i++) {
                if (FAR[i]) continue;
                if (B[i] !== last) {
                    ctx.fillStyle = COLORS[B[i]];
                    last = B[i];
                }
                const sz = Math.max(0.9, SZ[i] * u);
                ctx.globalAlpha = Math.min(1, AL[i] * BEAM[i] * 1.05);
                ctx.fillRect(X[i] - sz / 2, Y[i] - sz / 2, sz, sz);
            }
            ctx.globalAlpha = 1;
        }

        const loop = (now) => {
            if (!running) return;
            const t = (now - t0) / 1000;
            // ease toward the cursor-driven angles, plus a slow idle breathing
            tilt += (tiltTarget + 0.02 * Math.sin(t * 0.37) - tilt) * 0.06;
            roll += (rollTarget + 0.025 * Math.sin(t * 0.23) - roll) * 0.06;
            draw(t);
            raf = requestAnimationFrame(loop);
        };
        const start = () => {
            if (running || reduced || !visible) return;
            running = true;
            raf = requestAnimationFrame(loop);
        };
        const stop = () => {
            running = false;
            cancelAnimationFrame(raf);
        };

        const onMove = (e) => {
            const nx = (e.clientX / window.innerWidth - 0.5) * 2;
            const ny = (e.clientY / window.innerHeight - 0.5) * 2;
            tiltTarget = BASE_TILT + ny * 0.085;
            rollTarget = BASE_ROLL + nx * 0.07;
        };

        const ro = new ResizeObserver(resize);
        ro.observe(canvas);
        const io = new IntersectionObserver(
            ([entry]) => {
                visible = entry.isIntersecting;
                if (visible) start();
                else stop();
            },
            { threshold: 0 }
        );
        io.observe(canvas);
        if (!reduced) window.addEventListener("pointermove", onMove, { passive: true });
        resize();
        start();

        return () => {
            stop();
            ro.disconnect();
            io.disconnect();
            window.removeEventListener("pointermove", onMove);
        };
    }, []);

    return <canvas ref={ref} className={className} aria-hidden="true" data-testid="black-hole" />;
}
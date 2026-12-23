import { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";
import * as THREE from "three";
import CountUp from "./CountUp";

const VERT = `
uniform float uTime;
uniform vec3 uMouse;
uniform float uRepel;
attribute float aScale;
attribute float aRand;
varying float vAlpha;
void main() {
  vec3 p = position;
  float n = sin(p.x * 2.1 + uTime * 0.6) * cos(p.y * 1.7 - uTime * 0.4) * sin(p.z * 1.9 + uTime * 0.5);
  p += normalize(p + 0.0001) * n * 0.18;
  vec3 toM = p - uMouse;
  float d = length(toM);
  float f = smoothstep(1.35, 0.0, d);
  p += normalize(toM + 0.0001) * f * uRepel;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aScale * (30.0 / -mv.z);
  vAlpha = 0.3 + 0.7 * aRand;
}`;

const FRAG = `
precision mediump float;
varying float vAlpha;
void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  float a = smoothstep(0.5, 0.1, d);
  if (a < 0.02) discard;
  gl_FragColor = vec4(vec3(0.03), a * vAlpha);
}`;

export default function NeuralField() {
    const sectionRef = useRef(null);
    const canvasRef = useRef(null);
    const progressRef = useRef(0);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    useEffect(() => {
        const unsub = scrollYProgress.on("change", (v) => {
            progressRef.current = v;
        });
        return unsub;
    }, [scrollYProgress]);

    useEffect(() => {
        const wrap = canvasRef.current;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            42,
            wrap.clientWidth / wrap.clientHeight,
            0.1,
            100
        );
        const fitCamera = () => {
            const aspect = wrap.clientWidth / wrap.clientHeight;
            camera.position.z = aspect < 0.8 ? 9.4 : 6.4;
        };
        fitCamera();

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.5 : 2));
        renderer.setSize(wrap.clientWidth, wrap.clientHeight);
        renderer.domElement.style.touchAction = "pan-y";
        wrap.appendChild(renderer.domElement);

        const N = 6000;
        const radius = 2.05;
        const pos = new Float32Array(N * 3);
        const scl = new Float32Array(N);
        const rnd = new Float32Array(N);
        const phi = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < N; i++) {
            const y = 1 - (i / (N - 1)) * 2;
            const r = Math.sqrt(1 - y * y);
            const th = phi * i;
            const jitter = 0.88 + Math.random() * 0.2;
            pos[i * 3] = Math.cos(th) * r * radius * jitter;
            pos[i * 3 + 1] = y * radius * jitter;
            pos[i * 3 + 2] = Math.sin(th) * r * radius * jitter;
            scl[i] = 0.5 + Math.random() * 1.4;
            rnd[i] = Math.random();
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        geo.setAttribute("aScale", new THREE.BufferAttribute(scl, 1));
        geo.setAttribute("aRand", new THREE.BufferAttribute(rnd, 1));

        const mat = new THREE.ShaderMaterial({
            vertexShader: VERT,
            fragmentShader: FRAG,
            transparent: true,
            depthWrite: false,
            uniforms: {
                uTime: { value: 0 },
                uMouse: { value: new THREE.Vector3(99, 99, 99) },
                uRepel: { value: 0 },
            },
        });

        const points = new THREE.Points(geo, mat);
        const group = new THREE.Group();
        group.add(points);
        const wire = new THREE.Mesh(
            new THREE.IcosahedronGeometry(1.02, 1),
            new THREE.MeshBasicMaterial({
                wireframe: true,
                transparent: true,
                opacity: 0.06,
            })
        );
        group.add(wire);
        group.rotation.z = -0.25;
        scene.add(group);

        const raycaster = new THREE.Raycaster();
        const sphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), radius);
        const ndc = new THREE.Vector2(99, 99);
        let dragging = false;
        let lx = 0;
        let ly = 0;
        let targetRY = 0;
        let targetRX = 0;
        let repelTarget = 0;

        const onMove = (e) => {
            const rect = renderer.domElement.getBoundingClientRect();
            ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            repelTarget = 0.65;
            if (dragging) {
                targetRY += (e.clientX - lx) * 0.006;
                targetRX += (e.clientY - ly) * 0.004;
                lx = e.clientX;
                ly = e.clientY;
            }
        };
        const onDown = (e) => {
            dragging = true;
            lx = e.clientX;
            ly = e.clientY;
        };
        const onUp = () => {
            dragging = false;
        };
        const onLeave = () => {
            repelTarget = 0;
            dragging = false;
        };
        const el = renderer.domElement;
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerdown", onDown);
        window.addEventListener("pointerup", onUp);
        el.addEventListener("pointerleave", onLeave);

        let raf = 0;
        let running = false;
        const clock = new THREE.Clock();
        const hit = new THREE.Vector3();
        const local = new THREE.Vector3();
        const animate = () => {
            if (!running) return;
            raf = requestAnimationFrame(animate);
            const t = clock.getElapsedTime();
            mat.uniforms.uTime.value = t;
            if (!dragging) targetRY += 0.0021;

            const scrollRot = progressRef.current * Math.PI * 1.1;
            group.rotation.y += (targetRY + scrollRot - group.rotation.y) * 0.06;
            group.rotation.x += (targetRX - group.rotation.x) * 0.06;
            mat.uniforms.uRepel.value += (repelTarget - mat.uniforms.uRepel.value) * 0.08;

            if (ndc.x < 5) {
                raycaster.setFromCamera(ndc, camera);
                if (!raycaster.ray.intersectSphere(sphere, hit))
                    raycaster.ray.closestPointToPoint(sphere.center, hit);
                local.copy(hit);
                group.worldToLocal(local);
                mat.uniforms.uMouse.value.lerp(local, 0.25);
            }
            wire.rotation.y -= 0.0016;
            wire.rotation.x += 0.0009;
            renderer.render(scene, camera);
        };
        // render only while the section is near the viewport; stop the loop otherwise
        const start = () => {
            if (running) return;
            running = true;
            raf = requestAnimationFrame(animate);
        };
        const stop = () => {
            running = false;
            cancelAnimationFrame(raf);
        };
        const io = new IntersectionObserver(
            ([entry]) => (entry.isIntersecting ? start() : stop()),
            { rootMargin: "200px 0px" }
        );
        io.observe(wrap);
        start();

        const ro = new ResizeObserver(() => {
            const w = wrap.clientWidth;
            const h = wrap.clientHeight;
            fitCamera();
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        });
        ro.observe(wrap);

        return () => {
            running = false;
            cancelAnimationFrame(raf);
            io.disconnect();
            ro.disconnect();
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerdown", onDown);
            window.removeEventListener("pointerup", onUp);
            el.removeEventListener("pointerleave", onLeave);
            geo.dispose();
            mat.dispose();
            wire.geometry.dispose();
            wire.material.dispose();
            renderer.dispose();
            wrap.removeChild(renderer.domElement);
        };
    }, []);

    return (
        <section
            id="field"
            ref={sectionRef}
            data-testid="neural-field"
            className="relative h-[105vh] border-t border-line"
        >
            <h2
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center font-display font-extrabold uppercase tracking-tightest text-[22vw] text-ink/[0.045] select-none pointer-events-none"
            >
                Synapse
            </h2>

            <div ref={canvasRef} className="absolute inset-0 z-10" />

            <div className="absolute top-20 right-5 md:top-12 md:right-10 z-20 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-dim pointer-events-none text-right hidden sm:block">
                <span className="text-volt">
                    <CountUp to={6000} locale testid="node-count" />
                </span>{" "}
                nodes · live
            </div>
            <div className="absolute bottom-20 left-5 md:bottom-12 md:left-10 z-20 font-mono text-[10px] md:text-xs tracking-[0.22em] uppercase text-ink pointer-events-none">
                Drag to rotate · cursor disturbs the field
            </div>
        </section>
    );
}
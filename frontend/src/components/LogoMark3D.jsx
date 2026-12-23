import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export default function LogoMark3D({ size = 34 }) {
    const ref = useRef(null);

    useEffect(() => {
        const wrap = ref.current;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
        camera.position.set(0, 0, 4.4);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        const lowPower = window.matchMedia("(pointer: coarse)").matches;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowPower ? 1.5 : 2));
        renderer.setSize(size, size);
        wrap.appendChild(renderer.domElement);

        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

        const mat = new THREE.MeshPhysicalMaterial({
            color: 0x2e2eff,
            roughness: 0.22,
            metalness: 0.15,
            clearcoat: 1,
            clearcoatRoughness: 0.15,
            envMapIntensity: 1.4,
        });

        const group = new THREE.Group();
        const bar = new THREE.BoxGeometry(2.1, 0.52, 0.52);
        [0, Math.PI / 3, -Math.PI / 3].forEach((r) => {
            const m = new THREE.Mesh(bar, mat);
            m.rotation.z = r;
            group.add(m);
        });
        scene.add(group);

        let raf;
        const clock = new THREE.Clock();
        let last = 0;
        const animate = (now = performance.now()) => {
            raf = requestAnimationFrame(animate);
            if (lowPower && now - last < 33) return; // ~30fps on phones
            last = now;
            const t = clock.getElapsedTime();
            group.rotation.z = t * 0.5;
            group.rotation.y = Math.sin(t * 0.6) * 0.4;
            group.rotation.x = Math.cos(t * 0.4) * 0.22;
            renderer.render(scene, camera);
        };
        animate();

        return () => {
            cancelAnimationFrame(raf);
            bar.dispose();
            mat.dispose();
            pmrem.dispose();
            renderer.dispose();
            wrap.removeChild(renderer.domElement);
        };
    }, [size]);

    return (
        <div
            ref={ref}
            style={{ width: size, height: size }}
            data-testid="logo-3d"
            aria-hidden="true"
        />
    );
}
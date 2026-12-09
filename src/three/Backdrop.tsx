/* eslint-disable react-hooks/immutability -- react-three-fiber frame loops mutate three.js objects by design */
import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { ProductModel } from './models';
import { sceneState, useIsMobile, stopSide, MODEL_IDS } from './sceneState';

const N = MODEL_IDS.length;
const STEP = 7; // distance between showroom stops
/** Lateral offset of showroom stop i (alternating left/right of the corridor). */
const stopX = (i: number, portrait: boolean) => stopSide(i) * (portrait ? 0.9 : 2.1);
const damp = THREE.MathUtils.damp;
const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * Idle layout: products flank the page content (left/right columns) so the
 * headline stays clear. `spread` widens/narrows with the viewport aspect.
 */
const flankPos = (i: number, t: number, spread: number, portrait: boolean, out: THREE.Vector3) => {
  const side = i % 2 === 0 ? -1 : 1;
  const col = Math.floor(i / 2); // 0..3
  if (portrait) {
    return out.set(side * (1.3 + col * 0.35), 3.2 - col * 2.2 + Math.sin(t * 0.6 + i) * 0.12, -col * 1.2 - 2);
  }
  return out.set(
    side * (5.5 + (col % 2) * 0.8 + col * 0.25) * spread,
    (1.5 - col) * 1.25 + Math.sin(t * 0.6 + i) * 0.15,
    -col * 1.6 - 1
  );
};

const Models = () => {
  const groups = useRef<(THREE.Group | null)[]>([]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const size = useThree((st) => st.size);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const j = sceneState.journey;
    const aspect = size.width / size.height;
    const portrait = aspect < 0.9;
    const spread = THREE.MathUtils.clamp(aspect / 1.6, 0.55, 1.35);
    groups.current.forEach((g, i) => {
      if (!g) return;
      flankPos(i, t, spread, portrait, tmp);
      const jx = stopX(i, portrait);
      const jy = 0;
      const jz = -i * STEP;
      g.position.set(
        THREE.MathUtils.lerp(tmp.x, jx, j),
        THREE.MathUtils.lerp(tmp.y, jy, j) + Math.sin(t * 0.8 + i) * 0.06,
        THREE.MathUtils.lerp(tmp.z, jz, j)
      );
      const s = THREE.MathUtils.lerp(portrait ? 0.42 : 0.62, portrait ? 0.62 : 0.82, j);
      g.scale.setScalar(s);
      const faceIn = (i % 2 === 0 ? 1 : -1) * 0.38; // flank panels angle toward the centre
      const faceJ = stopSide(i) * 0.3; // showroom panels angle toward the caption side
      g.rotation.y = THREE.MathUtils.lerp(faceIn, faceJ, j) + Math.sin(t * 0.5 + i) * 0.1 + sceneState.pointerX * 0.18;
      g.rotation.x = Math.sin(t * 0.4 + i) * 0.04 - sceneState.pointerY * 0.08;
    });
  });

  return (
    <>
      {MODEL_IDS.map((id, i) => (
        <group key={id} ref={(el) => { groups.current[i] = el; }}>
          <ProductModel id={id} />
        </group>
      ))}
    </>
  );
};

const CameraRig = () => {
  const { camera, size } = useThree();
  const look = useMemo(() => new THREE.Vector3(0, 0, -3), []);
  const lightRig = useRef<THREE.Group>(null);
  const ringCam = useMemo(() => new THREE.Vector3(), []);
  const jCam = useMemo(() => new THREE.Vector3(), []);
  const jLook = useMemo(() => new THREE.Vector3(), []);
  const ringLook = useMemo(() => new THREE.Vector3(), []);
  const wantLook = useMemo(() => new THREE.Vector3(), []);
  const a = useMemo(() => new THREE.Vector3(), []);
  const b = useMemo(() => new THREE.Vector3(), []);
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, dt) => {
    sceneState.journey = damp(sceneState.journey, sceneState.journeyTarget, 2.2, dt);
    sceneState.progress = damp(sceneState.progress, sceneState.progressTarget, 4, dt);
    const portrait = size.width < size.height * 0.9;
    const j = sceneState.journey;
    const px = sceneState.pointerX;
    const py = sceneState.pointerY;

    // --- ring framing
    const inner = sceneState.page === 'inner';
    ringCam.set(px * 0.9, 0.5 + py * 0.4, inner ? 10 : portrait ? 11 : 9);
    ringLook.set(0, 0, -3);

    // --- journey framing: interpolate between consecutive stops
    const f = THREE.MathUtils.clamp(sceneState.progress, 0, 1) * (N - 1);
    const i0 = Math.min(Math.floor(f), N - 1);
    const i1 = Math.min(i0 + 1, N - 1);
    const k = smooth(f - i0);
    const dist = portrait ? 7 : 5.6;
    const stopCam = (i: number, out: THREE.Vector3) =>
      out.set(portrait ? stopX(i, true) * 0.6 : 0, 0.35, -i * STEP + dist);
    const stopLook = (i: number, out: THREE.Vector3) =>
      out.set(portrait ? stopX(i, true) * 0.6 : stopX(i, false) * 0.35, portrait ? -0.9 : 0, -i * STEP);
    stopCam(i0, a);
    stopCam(i1, b);
    jCam.copy(a).lerp(b, k);
    jCam.x += px * 0.5;
    jCam.y += py * 0.3;
    stopLook(i0, a);
    stopLook(i1, b);
    jLook.copy(a).lerp(b, k);

    target.copy(ringCam).lerp(jCam, j);
    wantLook.copy(ringLook).lerp(jLook, j);
    camera.position.x = damp(camera.position.x, target.x, 3.5, dt);
    camera.position.y = damp(camera.position.y, target.y, 3.5, dt);
    camera.position.z = damp(camera.position.z, target.z, 3.5, dt);
    look.x = damp(look.x, wantLook.x, 4, dt);
    look.y = damp(look.y, wantLook.y, 4, dt);
    look.z = damp(look.z, wantLook.z, 4, dt);
    camera.lookAt(look);

    if (lightRig.current) lightRig.current.position.copy(camera.position);
  });

  return (
    <group ref={lightRig}>
      <pointLight position={[2.5, 3, 1]} intensity={38} distance={26} color="#ffffff" />
      <pointLight position={[-4, 1.2, -3]} intensity={26} distance={26} color="#ffb070" />
      <pointLight position={[4, -1, -6]} intensity={18} distance={26} color="#6ea8ff" />
    </group>
  );
};

const Dust = ({ count }: { count: number }) => {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    // deterministic pseudo-random so the layout is stable across renders
    let seed = 1337;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 22;
      arr[i * 3 + 1] = (rand() - 0.5) * 9;
      arr[i * 3 + 2] = 6 - rand() * (STEP * N + 10);
    }
    return arr;
  }, [count]);
  const ref = useRef<THREE.Points>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.01;
  });
  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#9aa1ad" size={0.04} sizeAttenuation depthWrite={false} opacity={0.5} />
    </Points>
  );
};

const Floor = () => (
  <gridHelper args={[240, 120, '#cfd3da', '#e4e7ec']} position={[0, -1.7, -STEP * (N / 2)]} />
);

const Pointer = () => {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      sceneState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return null;
};

/**
 * Persistent full-viewport WebGL scene that sits behind every page. Home drives
 * it into a scroll-linked fly-through; other pages just see the product ring.
 */
const Backdrop = () => {
  const mobile = useIsMobile();
  return (
    <div className="fixed inset-0 z-0 bg-[#f4f5f7]" aria-hidden="true">
      <Canvas
        dpr={[1, mobile ? 1.25 : 1.75]}
        camera={{ position: [0, 0.5, 9], fov: 42, near: 0.1, far: 80 }}
        gl={{ antialias: !mobile, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#f4f5f7']} />
        <fog attach="fog" args={['#f4f5f7', 9, 36]} />
        <ambientLight intensity={1.1} />
        <hemisphereLight args={['#cfd8ff', '#1a1208', 0.5]} />
        <directionalLight position={[3, 6, 5]} intensity={1.1} />
        <CameraRig />
        <Models />
        <Floor />
        <Dust count={mobile ? 120 : 320} />
        <Pointer />
      </Canvas>
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(255,255,255,0.7)_100%)]" />
    </div>
  );
};

export default Backdrop;

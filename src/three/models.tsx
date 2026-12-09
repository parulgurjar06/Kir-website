import { Suspense, useMemo } from 'react';
import * as THREE from 'three';
import { useGLTF, useTexture } from '@react-three/drei';
import { productsData } from '../pages/Products';

/**
 * Product visuals for the 3D scene.
 *
 * Each product is shown as its REAL photograph, mounted on a slim rounded slab
 * with a soft floor reflection, so the 3D scene always matches the actual
 * product. If a real 3D model (.glb) exists for a product, list it in GLB_MODELS
 * below (files go in /public/models/) and it will be used instead of the photo.
 */
const GLB_MODELS: Record<number, string> = {
  // 1: '/models/wall-panel.glb',
};

const PANEL_H = 2.7; // world height of a photo panel
const RADIUS = 0.12;

const roundedRect = (w: number, h: number, r: number) => {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
};

/** Vertical fade used for the floor reflection. */
const useFadeTexture = () =>
  useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 4;
    c.height = 128;
    const g = c.getContext('2d')!;
    const grad = g.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, '#ffffff'); // top of the mirrored image (nearest the panel)
    grad.addColorStop(0.6, '#222222');
    grad.addColorStop(1, '#000000');
    g.fillStyle = grad;
    g.fillRect(0, 0, 4, 128);
    return new THREE.CanvasTexture(c);
  }, []);

/** Radial blob used as a soft drop shadow. */
const useShadowTexture = () =>
  useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d')!;
    const grad = g.createRadialGradient(64, 64, 8, 64, 64, 62);
    grad.addColorStop(0, 'rgba(15,23,42,1)');
    grad.addColorStop(0.6, 'rgba(15,23,42,0.45)');
    grad.addColorStop(1, 'rgba(15,23,42,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);

const PhotoPanel = ({ id }: { id: number }) => {
  const product = productsData.find((p) => p.id === id) ?? productsData[0];
  const tex = useTexture(product.image);
  const fade = useFadeTexture();
  const shadow = useShadowTexture();

  const { slab, face, shadowScale } = useMemo(() => {
    const img = tex.image as { width: number; height: number };
    const aspect = img.width / img.height;
    const w = PANEL_H * Math.min(Math.max(aspect, 0.7), 1.4);
    const shape = roundedRect(w, PANEL_H, RADIUS);
    const slab = new THREE.ExtrudeGeometry(shape, { depth: 0.07, bevelEnabled: false, curveSegments: 8 });
    const face = new THREE.ShapeGeometry(shape, 8);
    // map the photo across the face (cover-fit when the clamped width differs from the photo's aspect)
    const pos = face.attributes.position;
    const uv = new Float32Array(pos.count * 2);
    const photoW = PANEL_H * aspect;
    const crop = Math.min(w / photoW, 1);
    for (let i = 0; i < pos.count; i++) {
      uv[i * 2] = 0.5 + (pos.getX(i) / w) * crop;
      uv[i * 2 + 1] = pos.getY(i) / PANEL_H + 0.5;
    }
    face.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    return { slab, face, shadowScale: w / PANEL_H };
  }, [tex]);

  return (
    <group>
      {/* slab edge */}
      <mesh geometry={slab} position={[0, 0, -0.07]}>
        <meshStandardMaterial color="#c9ced6" roughness={0.4} metalness={0.5} />
      </mesh>
      {/* photo */}
      <mesh geometry={face} position={[0, 0, 0.002]}>
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      {/* soft drop shadow on the backdrop */}
      <mesh position={[0.18, -0.22, -0.4]} scale={[shadowScale, 1, 1]}>
        <planeGeometry args={[PANEL_H * 1.35, PANEL_H * 1.35]} />
        <meshBasicMaterial map={shadow} transparent opacity={0.32} depthWrite={false} toneMapped={false} />
      </mesh>
      {/* floor reflection */}
      <mesh position={[0, -PANEL_H - 0.35, 0]} scale={[1, -1, 1]} geometry={face}>
        <meshBasicMaterial map={tex} alphaMap={fade} transparent opacity={0.16} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
};

const GlbModel = ({ url }: { url: string }) => {
  const { scene } = useGLTF(url);
  const clone = useMemo(() => {
    const c = scene.clone(true);
    const box = new THREE.Box3().setFromObject(c);
    const size = box.getSize(new THREE.Vector3());
    const k = PANEL_H / Math.max(size.x, size.y, size.z, 0.001);
    c.scale.setScalar(k);
    c.position.sub(box.getCenter(new THREE.Vector3()).multiplyScalar(k));
    return c;
  }, [scene]);
  return <primitive object={clone} />;
};

export const ProductModel = ({ id }: { id: number }) => (
  <Suspense fallback={null}>{GLB_MODELS[id] ? <GlbModel url={GLB_MODELS[id]} /> : <PhotoPanel id={id} />}</Suspense>
);

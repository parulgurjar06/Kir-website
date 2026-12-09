import { useEffect, useState } from 'react';

/**
 * Tiny shared store between the DOM (scroll sections) and the WebGL scene.
 * It is mutated from scroll/pointer handlers and read every frame by the
 * scene, so it deliberately avoids React state to stay cheap.
 */
export const sceneState = {
  /** 0 → ring of products around the page, 1 → fly-through showroom journey (smoothed) */
  journey: 0,
  /** where `journey` is heading; set from the DOM */
  journeyTarget: 0,
  /** 0..1 scroll progress through the journey section (smoothed) */
  progress: 0,
  /** where `progress` is heading; set from the DOM */
  progressTarget: 0,
  /** normalised pointer, -1..1 */
  pointerX: 0,
  pointerY: 0,
  /** which route we are on – the scene frames itself differently per page */
  page: 'home' as 'home' | 'inner',
};

const probeWebGL = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let cached: boolean | null = null;
/** True when the browser can run the immersive scene (WebGL available, motion allowed). */
export const scene3DSupported = (): boolean => {
  if (cached === null) cached = probeWebGL() && !prefersReducedMotion();
  return cached;
};

export const useScene3D = () => {
  const [ok] = useState(scene3DSupported);
  return ok;
};

export const useIsMobile = () => {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  useEffect(() => {
    const on = () => setM(window.innerWidth < 768);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return m;
};

/** Side of the screen each journey stop sits on (+1 = right, -1 = left). */
export const stopSide = (i: number) => (i % 2 === 0 ? 1 : -1);

/** Product ids (see productsData) that have a 3D model, in showroom order. */
export const MODEL_IDS = [1, 2, 3, 4, 5, 6, 7, 8];

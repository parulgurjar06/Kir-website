import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { ProductModel } from './models';

/** Interactive viewer: drag to tilt, scroll/pinch to zoom in on the photo. */
const ProductViewer = ({ id }: { id: number }) => (
  <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 6.2], fov: 38 }} gl={{ antialias: true }}>
    <color attach="background" args={['#f4f5f7']} />
    <ambientLight intensity={0.8} />
    <directionalLight position={[3, 5, 4]} intensity={1.4} />
    <ProductModel id={id} />
    <OrbitControls
      enablePan={false}
      enableDamping
      minDistance={3}
      maxDistance={8}
      minAzimuthAngle={-0.9}
      maxAzimuthAngle={0.9}
      minPolarAngle={1.1}
      maxPolarAngle={2.0}
    />
  </Canvas>
);

export default ProductViewer;

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

interface ModelViewerProps {
  /** Manifest asset ID. Phase 4 loads the real GLB via services/assets; until then a block stands in. */
  assetId: string | null;
  accentColor: string;
}

/** Placeholder viewer proving the R3F pipeline. Lazy-loaded so three.js stays out of the main bundle. */
export default function ModelViewer({ assetId, accentColor }: ModelViewerProps) {
  return (
    <div className="relative h-72 border border-line bg-bunker">
      <Canvas camera={{ position: [4, 2.5, 5], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 3]} intensity={1.2} />
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[3, 1, 1.6]} />
          <meshStandardMaterial color={accentColor} roughness={0.8} metalness={0.2} />
        </mesh>
        <gridHelper args={[12, 12, '#65734D', '#2F382F']} />
        <OrbitControls enablePan={false} minDistance={3} maxDistance={10} />
      </Canvas>
      <p className="pointer-events-none absolute bottom-2 left-3 text-xs text-paper-dim">
        {assetId ? `Asset ${assetId}` : 'Placeholder block. No 3D model has been imported for this vehicle.'}
      </p>
    </div>
  );
}

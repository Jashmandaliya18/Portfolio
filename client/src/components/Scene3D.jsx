import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Sparkles } from '@react-three/drei';
import { useMouseContext } from '../context/MouseContext';
import * as THREE from 'three';
import { useRef } from 'react';

/* ===== Minimalist Floating Particles ===== */
function MouseReactiveDust() {
  const dustRef = useRef();
  const { normalizedPosition, isMobile } = useMouseContext();

  useFrame(() => {
    if (!dustRef.current || isMobile) return;
    dustRef.current.rotation.y = THREE.MathUtils.lerp(dustRef.current.rotation.y, normalizedPosition.x * 0.1, 0.05);
    dustRef.current.rotation.x = THREE.MathUtils.lerp(dustRef.current.rotation.x, -normalizedPosition.y * 0.1, 0.05);
  });

  return (
    <group ref={dustRef}>
      <Sparkles count={300} scale={20} size={2} speed={0.2} opacity={0.25} color="#00f0ff" />
      <Sparkles count={200} scale={25} size={3} speed={0.1} opacity={0.2} color="#39ff14" />
      <Sparkles count={100} scale={15} size={4} speed={0.3} opacity={0.15} color="#a855f7" />
    </group>
  );
}

/* ===== Clean Starry Sky Background ===== */
export default function Scene3D() {
  const { isMobile } = useMouseContext();

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        background: 'linear-gradient(to bottom, #030308, #0a0a1a)',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 1.5)}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#030308']} />
        
        {/* Deep background stars */}
        <Stars radius={50} depth={50} count={isMobile ? 1000 : 3000} factor={4} saturation={0} fade speed={1} />
        
        {/* Interactive floating dust/particles */}
        <MouseReactiveDust />
      </Canvas>
      <div className="grid-overlay" style={{ opacity: 0.05 }} />
    </div>
  );
}

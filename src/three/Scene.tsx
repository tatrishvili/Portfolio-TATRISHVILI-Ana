import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import Fireflies from "./Fireflies";
import Girl from "./Girl";

// Colours above 1.0 are "brighter than white": only those pass the bloom threshold,
// so the fireflies (see Fireflies.tsx) and the ring glow while the skin and clothes stay crisp.
const RING = new THREE.Color("#00D4FF").multiplyScalar(2.4);

/** The camera drifts a little with the mouse (parallax) and always looks at Ana. */
function CameraRig() {
  const target = useMemo(() => new THREE.Vector3(0, 0.95, 0), []);
  useFrame((state, dt) => {
    const cam = state.camera;
    const k = 1 - Math.exp(-dt * 2);
    cam.position.x += (state.pointer.x * 0.35 - cam.position.x) * k;
    cam.position.y += (1.15 + state.pointer.y * 0.12 - cam.position.y) * k;
    cam.lookAt(target);
  });
  return null;
}

function GlowRing() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((s) => {
    const m = ref.current.material as THREE.MeshBasicMaterial;
    m.opacity = 0.55 + Math.sin(s.clock.elapsedTime * 1.6) * 0.15;
  });
  return (
    <mesh ref={ref} rotation-x={-Math.PI / 2} position-y={0.005}>
      <ringGeometry args={[0.62, 0.68, 96]} />
      <meshBasicMaterial color={RING} toneMapped={false} transparent />
    </mesh>
  );
}

/** short sparkle burst after a hi-five: fireflies that fade out in ~1.5 s */
function Burst() {
  const group = useRef<THREE.Group>(null!);
  const born = useRef<number | null>(null);
  useFrame((s) => {
    if (born.current === null) born.current = s.clock.elapsedTime;
    const age = s.clock.elapsedTime - born.current;
    group.current.visible = age < 1.6;
    group.current.scale.setScalar(1 + age * 0.6);
  });
  return (
    <group ref={group} position={[0, 1.1, 0.2]}>
      <Fireflies count={28} area={[1, 1.4, 0.8]} position={[0, 0, 0]} size={120} speed={2.5} brightness={3} />
    </group>
  );
}

export default function Scene({ label }: { label: string }) {
  // each hi-five adds a short burst of extra sparkles around the girl
  const [burst, setBurst] = useState(0);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.15, 3.6], fov: 35, near: 0.1, far: 60 }}
      gl={{ antialias: true, toneMapping: THREE.NoToneMapping }}
      aria-label={label}
      role="img"
    >
      <color attach="background" args={["#020D29"]} />

      {/* soft fill + a warm key light from the front-left + a violet rim light from behind */}
      <ambientLight intensity={1.05} />
      <directionalLight position={[-2, 3, 4]} intensity={0.9} />
      <directionalLight position={[2.5, 2.5, -3]} intensity={2.2} color="#A855F7" />

      <Girl onHighFive={() => setBurst((b) => b + 1)} />

      {/* ground: a dark clearing with a glowing cyan ring */}
      <mesh rotation-x={-Math.PI / 2}>
        <circleGeometry args={[3.2, 64]} />
        <meshBasicMaterial color="#061D52" />
      </mesh>
      <GlowRing />

      {/* fireflies */}
      <Fireflies />
      {burst > 0 && <Burst key={burst} />}

      <CameraRig />

      <EffectComposer>
        <Bloom mipmapBlur intensity={0.9} luminanceThreshold={1} luminanceSmoothing={0.2} />
        <Vignette offset={0.25} darkness={0.75} />
      </EffectComposer>
    </Canvas>
  );
}

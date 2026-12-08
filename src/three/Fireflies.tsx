import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type Props = {
  count?: number;
  /** size of the box the fireflies live in [x, y, z] */
  area?: [number, number, number];
  position?: [number, number, number];
  color?: string;
  /** >1 makes them brighter than white, so the bloom picks them up */
  brightness?: number;
  size?: number;
  speed?: number;
};

/**
 * Soft round fireflies drawn as GPU points (one draw call for all of them).
 * Each one drifts on its own little loop and pulses; additive blending makes overlaps glow.
 */
export default function Fireflies({
  count = 60,
  area = [6, 3, 4],
  position = [0, 1.4, -0.5],
  color = "#FFB52E",
  brightness = 2.2,
  size = 95,
  speed = 0.4,
}: Props) {
  const material = useRef<THREE.ShaderMaterial>(null!);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * area[0];
      pos[i * 3 + 1] = (Math.random() - 0.5) * area[1];
      pos[i * 3 + 2] = (Math.random() - 0.5) * area[2];
      seed[i] = Math.random() * 100;
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, area.join(",")]); // join: a new [x, y, z] array each render must not rebuild the points

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color).multiplyScalar(brightness) },
      uSize: { value: size },
      uSpeed: { value: speed },
      uPixelRatio: { value: 1 },
    }),
    [color, brightness, size, speed]
  );

  useFrame((state) => {
    material.current.uniforms.uTime.value = state.clock.elapsedTime;
    material.current.uniforms.uPixelRatio.value = state.gl.getPixelRatio();
  });

  return (
    <points geometry={geometry} position={position} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
        vertexShader={/* glsl */ `
          uniform float uTime, uSize, uSpeed, uPixelRatio;
          attribute float aSeed;
          varying float vPulse;
          void main() {
            vec3 p = position;
            float t = uTime * uSpeed + aSeed;
            p += vec3(sin(t * 1.3) * 0.25, sin(t * 0.9 + aSeed) * 0.18, cos(t * 1.1) * 0.25);
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            vPulse = 0.55 + 0.45 * sin(uTime * 2.0 + aSeed * 3.0);
            gl_PointSize = uSize * uPixelRatio * (0.6 + 0.4 * vPulse) / -mv.z;
          }
        `}
        fragmentShader={/* glsl */ `
          uniform vec3 uColor;
          varying float vPulse;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float glow = smoothstep(0.5, 0.0, d);   // soft round falloff, fully transparent at the edge
            glow *= glow;
            gl_FragColor = vec4(uColor * glow * vPulse, glow);
          }
        `}
      />
    </points>
  );
}

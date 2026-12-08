import { useAnimations, useGLTF } from "@react-three/drei";
import { useFrame, type ThreeElements, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { asset } from "../lib/asset";

const MODEL_URL = asset("models/girl.glb");
// Draco decoder copied into /public/draco (no Google CDN, works offline)
const DRACO_URL = asset("draco/");

/** Names of the clips inside girl.glb (exported from Blender). */
export type GirlClip = "Idle" | "Wave" | "Walk" | "Sit" | "Jump" | "LookAround";

/**
 * A 3-step "toon ramp": shadow, mid-tone, lit.
 * MeshToonMaterial reads it to get flat cartoon shading instead of smooth gradients.
 */
function makeToonRamp() {
  const data = new Uint8Array([95, 175, 255]);
  const tex = new THREE.DataTexture(data, data.length, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

type Props = {
  /** called when the visitor clicks the character (used for the hi-five sparkles) */
  onHighFive?: () => void;
} & ThreeElements["group"];

export default function Girl({ onHighFive, ...groupProps }: Props) {
  const group = useRef<THREE.Group>(null!);
  const { scene, animations } = useGLTF(MODEL_URL, DRACO_URL);
  const { actions } = useAnimations(animations, group);
  const ramp = useMemo(makeToonRamp, []);

  // 1) Swap the exported PBR materials for toon materials (same colours, flat cartoon look).
  useEffect(() => {
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh || mesh.userData.toon) return;
      const old = mesh.material as THREE.MeshStandardMaterial;
      mesh.material = new THREE.MeshToonMaterial({
        name: old.name,
        color: old.color,
        map: old.map,
        vertexColors: old.vertexColors, // the hair gradient lives in vertex colours
        emissive: old.emissive,
        emissiveIntensity: old.emissiveIntensity,
        gradientMap: ramp,
      });
      old.dispose();
      mesh.userData.toon = true;
      mesh.frustumCulled = false; // skinned meshes move outside their original bounds
    });
  }, [scene, ramp]);

  // 2) Animation helper: cross-fade from the current clip to another one.
  const current = useRef<GirlClip | null>(null);
  const play = (name: GirlClip, fade = 0.35) => {
    const next = actions[name];
    if (!next) return;
    const prev = current.current ? actions[current.current] : null;
    next.reset().setEffectiveWeight(1).fadeIn(fade).play();
    if (prev && prev !== next) prev.fadeOut(fade);
    current.current = name;
  };

  // Wave hello on arrival, then settle into Idle.
  const backToIdle = useRef<number | undefined>(undefined);
  const waveThenIdle = (ms = 4000) => {
    play("Wave");
    window.clearTimeout(backToIdle.current);
    backToIdle.current = window.setTimeout(() => play("Idle"), ms);
  };
  useEffect(() => {
    waveThenIdle();
    return () => window.clearTimeout(backToIdle.current);
  }, [actions]);

  // 3) Things the animation clips don't do: blinking and looking at the mouse.
  const face = useMemo(() => {
    let body: THREE.Mesh | undefined;
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.morphTargetDictionary && "Blink" in m.morphTargetDictionary) body = m;
    });
    return {
      body,
      blink: body?.morphTargetDictionary?.Blink ?? -1,
      head: scene.getObjectByName("Head"),
      eyes: ["LeftEye", "RightEye"].map((n) => scene.getObjectByName(n)).filter(Boolean) as THREE.Object3D[],
    };
  }, [scene]);

  const blinkState = useRef({ next: 2.5, t: -1 });
  const look = useRef(new THREE.Vector2());
  const tmpQ = useMemo(() => new THREE.Quaternion(), []);
  const turn = useMemo(() => new THREE.Quaternion(), []);
  const axis = useMemo(() => new THREE.Vector3(), []);

  /** rotate a bone around a WORLD axis, on top of what the animation clip set this frame */
  const addWorldRotation = (bone: THREE.Object3D, worldAxis: THREE.Vector3, angle: number) => {
    if (!bone.parent) return;
    bone.parent.getWorldQuaternion(tmpQ);
    tmpQ.multiply(bone.quaternion).invert(); // world -> bone space
    axis.copy(worldAxis).applyQuaternion(tmpQ).normalize();
    bone.quaternion.multiply(turn.setFromAxisAngle(axis, angle));
  };

  const UP = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const RIGHT = useMemo(() => new THREE.Vector3(1, 0, 0), []);

  // This useFrame is registered after useAnimations', so it runs after the mixer each frame.
  useFrame((state, dt) => {
    // blink every 2–5 s, ~160 ms long
    const b = blinkState.current;
    const time = state.clock.elapsedTime;
    let w = 0;
    if (b.t < 0 && time > b.next) b.t = 0;
    if (b.t >= 0) {
      b.t += dt;
      const half = 0.08;
      w = b.t < half ? b.t / half : Math.max(0, 1 - (b.t - half) / half);
      if (b.t > half * 2) {
        b.t = -1;
        b.next = time + 2 + Math.random() * 3;
      }
    }
    if (face.body?.morphTargetInfluences && face.blink >= 0) face.body.morphTargetInfluences[face.blink] = w;

    // head and eyes follow the pointer a little (smoothed)
    look.current.lerp(state.pointer, 1 - Math.exp(-dt * 4));
    const yaw = look.current.x * 0.35;
    const pitch = -look.current.y * 0.18;
    if (face.head) {
      addWorldRotation(face.head, UP, yaw);
      addWorldRotation(face.head, RIGHT, pitch);
    }
    for (const eye of face.eyes) {
      addWorldRotation(eye, UP, yaw * 0.8);
      addWorldRotation(eye, RIGHT, pitch * 0.6);
    }
  });

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    waveThenIdle(2600);
    onHighFive?.();
  };

  return (
    <group ref={group} {...groupProps} dispose={null}>
      <primitive
        object={scene}
        onClick={onClick}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "")}
      />
    </group>
  );
}

useGLTF.preload(MODEL_URL, DRACO_URL);

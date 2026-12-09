"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Neutral studio reflections so the glossy shapes read as 3D, generated once. */
function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    // Three.js scene graphs are mutable by design.
    // eslint-disable-next-line react-hooks/immutability
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

class Helix extends THREE.Curve<THREE.Vector3> {
  constructor(private turns = 3.2, private radius = 0.38, private height = 1.25) {
    super();
  }
  getPoint(t: number, target = new THREE.Vector3()) {
    const a = t * Math.PI * 2 * this.turns;
    return target.set(Math.cos(a) * this.radius, (t - 0.5) * this.height, Math.sin(a) * this.radius);
  }
}

function Glossy({ color = "#ff5b14" }: { color?: string }) {
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={0.3}
      metalness={0.05}
      clearcoat={1}
      clearcoatRoughness={0.08}
      envMapIntensity={0.45}
      emissive="#ff3d00"
      emissiveIntensity={0.18}
    />
  );
}

function Float({
  children,
  position,
  speed = 1,
  spin = [0.2, 0.3, 0],
  animate,
}: {
  children: React.ReactNode;
  position: [number, number, number];
  speed?: number;
  spin?: [number, number, number];
  animate: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const offset = useMemo(() => position[0] * 3.1 + position[1], [position]);
  const { pointer } = useThree();
  useFrame((state, dt) => {
    if (!animate || !ref.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    ref.current.position.y = position[1] + Math.sin(t) * 0.12;
    ref.current.position.x = position[0] + pointer.x * 0.12;
    ref.current.rotation.x += dt * spin[0];
    ref.current.rotation.y += dt * spin[1];
    ref.current.rotation.z += dt * spin[2];
  });
  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  );
}

function Shapes({ animate }: { animate: boolean }) {
  const { viewport } = useThree();
  const helix = useMemo(() => new THREE.TubeGeometry(new Helix(), 220, 0.085, 18, false), []);
  useEffect(() => () => helix.dispose(), [helix]);

  // Canvas is a square around the photo; place shapes at its corners.
  const w = viewport.width / 2;
  const h = viewport.height / 2;
  return (
    <>
      {/* rounded pyramid, top-left */}
      <Float position={[-w * 0.68, h * 0.66, 0]} spin={[0.15, 0.35, 0.05]} animate={animate}>
        <mesh rotation={[0.5, 0.4, -0.6]} scale={0.62}>
          <coneGeometry args={[0.75, 1.05, 3, 1]} />
          <Glossy />
        </mesh>
      </Float>
      {/* spring coil, bottom-right */}
      <Float position={[w * 0.56, -h * 0.52, 0]} speed={0.8} spin={[0, 0.5, 0]} animate={animate}>
        <mesh geometry={helix} rotation={[0.35, 0, -0.5]} scale={0.66}>
          <Glossy color="#ff6a26" />
        </mesh>
      </Float>
      {/* small sphere, right */}
      <Float position={[w * 0.6, h * 0.5, -0.5]} speed={1.3} spin={[0, 0, 0]} animate={animate}>
        <mesh scale={0.16}>
          <sphereGeometry args={[1, 32, 32]} />
          <Glossy color="#ff8a4c" />
        </mesh>
      </Float>
      {/* torus, lower-left */}
      <Float position={[-w * 0.72, -h * 0.4, -0.4]} speed={0.9} spin={[0.4, 0.2, 0]} animate={animate}>
        <mesh scale={0.22}>
          <torusGeometry args={[1, 0.38, 24, 64]} />
          <Glossy color="#c73d00" />
        </mesh>
      </Float>
    </>
  );
}

export default function HeroScene({ active, reduced }: { active: boolean; reduced: boolean }) {
  const animate = active && !reduced;
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={animate ? "always" : "demand"}
      aria-hidden
    >
      <Environment />
      <ambientLight intensity={0.25} />
      <directionalLight position={[-3, 4, 5]} intensity={1.1} color="#ffe2cf" />
      <pointLight position={[3, -2, 3]} intensity={25} color="#ff7a30" />
      <Shapes animate={animate} />
    </Canvas>
  );
}

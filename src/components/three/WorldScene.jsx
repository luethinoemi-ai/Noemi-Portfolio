import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import MainIsland from "./islands/MainIsland";
import PersonalRoom from "./room/PersonalRoom";

export default function WorldScene({
  onSelect,
  theme = "dark",
  reducedMotion = false,
}) {
  const isDark = theme !== "light";

  const background = isDark
    ? "#0b0b0d"
    : "#f7edf1";

  return (
    <Canvas
      shadows
      camera={{
        position: [11, 9, 16],
        fov: 42,
        near: 0.1,
        far: 100,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
      }}
    >
      <color attach="background" args={[background]} />

      <fog
        attach="fog"
        args={[background, 25, 55]}
      />

      <ambientLight intensity={isDark ? 0.9 : 1.3} />

      <hemisphereLight
        args={[
          isDark ? "#c8ddff" : "#ffffff",
          isDark ? "#6d5b64" : "#b9a9a3",
          isDark ? 1.1 : 1.4,
        ]}
      />

      <directionalLight
        position={[8, 14, 9]}
        intensity={isDark ? 2.4 : 2}
        color="#ffe4d6"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-camera-near={0.5}
        shadow-camera-far={45}
        shadow-normalBias={0.025}
      />

      <directionalLight
        position={[-7, 5, -6]}
        intensity={0.65}
        color="#b9c9ff"
      />

      <Suspense fallback={null}>
        <PersonalRoom
          position={[-4, -1.4, 1.8]}
          scale={0.85}
          onSelect={onSelect}
        />

        <MainIsland
          position={[3.2, 2.0, -1]}
          scale={0.9}
          onSelect={onSelect}
          reducedMotion={reducedMotion}
        />
      </Suspense>

      <OrbitControls
        makeDefault
        enablePan
        enableDamping
        dampingFactor={0.06}
        minDistance={6}
        maxDistance={28}
        minPolarAngle={0.2}
        maxPolarAngle={1.5}
        target={[0, 0.5, 0]}
      />
    </Canvas>
  );
}
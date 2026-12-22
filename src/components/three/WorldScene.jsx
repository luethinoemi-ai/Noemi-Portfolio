import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense } from "react";

import MainIsland from "./islands/MainIsland";

export default function WorldScene({
  onSelect,
  theme = "dark",
  reducedMotion = false,
}) {
  const isDark = theme !== "light";

  const backgroundColor = isDark
    ? "#0b0b0d"
    : "#f7edf1";

  const fogColor = isDark
    ? "#0b0b0d"
    : "#f7edf1";

  return (
    <Canvas
      shadows
      camera={{
        position: [8, 7, 11],
        fov: 42,
        near: 0.1,
        far: 100,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
    >
      
      <color
        attach="background"
        args={[backgroundColor]}
      />

      <fog
        attach="fog"
        args={[fogColor, 18, 38]}
      />

      <ambientLight
        intensity={isDark ? 1.1 : 1.5}
      />

      <hemisphereLight
        args={[
          isDark ? "#c8ddff" : "#ffffff",
          isDark ? "#6d5b64" : "#b9a9a3",
          isDark ? 1.1 : 1.4,
        ]}
      />

      <directionalLight
        position={[7, 11, 6]}
        intensity={isDark ? 2.5 : 2}
        color={isDark ? "#ffe4d6" : "#fff3e8"}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-camera-near={0.5}
        shadow-camera-far={35}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
      />

      <directionalLight
        position={[-6, 4, -5]}
        intensity={isDark ? 0.65 : 0.5}
        color="#b9c9ff"
      />

      <Suspense fallback={null}>
        <MainIsland
          position={[0, 0, 0]}
          scale={1}
          onSelect={onSelect}
          reducedMotion={reducedMotion}
        />
      </Suspense>

      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minDistance={6}
        maxDistance={20}
        minPolarAngle={0.25}
        maxPolarAngle={1.45}
        target={[0, 0.2, 0]}
      />
    </Canvas>
  );
}
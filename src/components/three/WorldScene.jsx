import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import Islands from "./Islands";

export default function WorldScene({ onSelect }) {
  return (
    <Canvas
      shadows
      camera={{
        position: [10, 9, 14],
        fov: 45,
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
  args={["#0b0b0d"]}
/>

<fog
  attach="fog"
  args={["#0b0b0d", 20, 42]}
/>

      <ambientLight intensity={1.4} />

      <hemisphereLight
        args={["#cfe4ff", "#806e64", 1.2]}
      />

      <directionalLight
        position={[8, 12, 6]}
        intensity={2.5}
        color="#ffe4cf"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-bias={-0.0005}
      />

      <directionalLight
        position={[-5, 4, -6]}
        intensity={0.8}
        color="#b7c9ff"
      />

      <Islands onSelect={onSelect} />

      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        minDistance={8}
        maxDistance={25}
        minPolarAngle={0.3}
        maxPolarAngle={1.4}
        target={[0, 0, 1]}
      />

    </Canvas>
  );
}
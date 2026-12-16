import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import Room from "./Room";
import Islands from "./Islands";

export default function WorldScene({ onSelect }) {
  return (
    <Canvas
      camera={{
        position: [8, 6, 12],
        fov: 45,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        powerPreference: "low-power",
      }}
    >
      <color attach="background" args={["#0b0b0d"]} />

      <ambientLight intensity={1.5} />

      <directionalLight
        position={[5, 10, 5]}
        intensity={3}
      />

      <pointLight
        position={[-2, 4, 2]}
        intensity={20}
        color="#e0708a"
      />

      <Room onSelect={onSelect} />

      <Islands onSelect={onSelect} />

      <OrbitControls
        enablePan={false}
        minDistance={6}
        maxDistance={22}
        minPolarAngle={0.3}
        maxPolarAngle={1.5}
        target={[1, 0, 0]}
      />
    </Canvas>
  );
}
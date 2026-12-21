import { Canvas } from "@react-three/fiber";
import FloatingShape from "./FloatingShape";

export default function HeroScene({
  color,
  reducedMotion = false,
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{
        position: [0, 0, 5],
        fov: 45,
      }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      }}
    >
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[3, 4, 5]}
        intensity={3}
      />

      <directionalLight
        position={[-3, -2, -4]}
        intensity={1.5}
        color="#f2a7b8"
      />

      <FloatingShape
        color={color}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}

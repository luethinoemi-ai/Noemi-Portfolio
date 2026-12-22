import { Float } from "@react-three/drei";

export default function Cat({
  name = "Oreo",
  position = [0, 0, 0],
  scale = 1,
  spotColor = "#242329",
  onSelect,
}) {
  return (
    <Float
      speed={0.6}
      floatIntensity={0.015}
      rotationIntensity={0}
    >
      <group
        position={position}
        scale={scale}
        onClick={(event) => {
          event.stopPropagation();
          onSelect?.(name.toLowerCase());
        }}
      >
        <mesh position={[0, 0.35, 0]} castShadow>
          <sphereGeometry args={[0.32, 16, 12]} />
          <meshStandardMaterial color="#f7f5f2" />
        </mesh>

        <mesh position={[0, 0.67, 0.2]} castShadow>
          <sphereGeometry args={[0.24, 16, 12]} />
          <meshStandardMaterial color="#f7f5f2" />
        </mesh>

        {[-0.15, 0.15].map((x) => (
          <mesh
            key={x}
            position={[x, 0.87, 0.2]}
            rotation={[0, 0, x > 0 ? -0.2 : 0.2]}
            castShadow
          >
            <coneGeometry args={[0.105, 0.23, 4]} />
            <meshStandardMaterial color={spotColor} />
          </mesh>
        ))}

        {[-0.095, 0.095].map((x) => (
          <mesh
            key={`eye-${x}`}
            position={[x, 0.7, 0.415]}
          >
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshBasicMaterial color="#30343a" />
          </mesh>
        ))}

        <mesh position={[0, 0.59, 0.445]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial color="#e8a5ae" />
        </mesh>

        <mesh
          position={[-0.16, 0.42, 0.22]}
          scale={[0.45, 0.35, 0.15]}
        >
          <sphereGeometry args={[0.3, 12, 8]} />
          <meshStandardMaterial color={spotColor} />
        </mesh>

        <mesh
          position={[0.2, 0.4, -0.17]}
          scale={[0.55, 0.4, 0.2]}
        >
          <sphereGeometry args={[0.3, 12, 8]} />
          <meshStandardMaterial color={spotColor} />
        </mesh>

        <mesh
          position={[0.24, 0.52, -0.32]}
          rotation={[0.3, 0, -0.6]}
        >
          <cylinderGeometry args={[0.045, 0.065, 0.55, 8]} />
          <meshStandardMaterial color={spotColor} />
        </mesh>
      </group>
    </Float>
  );
}
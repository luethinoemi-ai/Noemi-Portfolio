import { Float, Text } from "@react-three/drei";

const islands = [
  {
    id: "github",
    title: "GitHub",
    position: [2, 0.4, -1],
    color: "#e0708a",
  },
  {
    id: "research",
    title: "Research",
    position: [4.5, 0.8, -2],
    color: "#8b7bb5",
  },
  {
    id: "motorcycle",
    title: "Motorcycles",
    position: [3, -0.3, 2],
    color: "#b56b82",
  },
  {
    id: "gaming",
    title: "Gaming",
    position: [6, 0.2, 1],
    color: "#7187ad",
  },
];

function Island({ island, onSelect }) {
  return (
    <Float
      speed={1}
      rotationIntensity={0.05}
      floatIntensity={0.2}
    >
      <group position={island.position}>

        {/* Island base */}
        <mesh
          onClick={(event) => {
            event.stopPropagation();
            onSelect(island.id);
          }}
        >
          <cylinderGeometry args={[0.9, 0.55, 0.45, 6]} />
          <meshStandardMaterial
            color={island.color}
            roughness={0.8}
          />
        </mesh>

        {/* Island surface */}
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.9, 0.9, 0.08, 6]} />
          <meshStandardMaterial color="#3a3944" />
        </mesh>

        {/* Decorative crystal */}
        <mesh position={[0, 0.75, 0]}>
          <octahedronGeometry args={[0.35]} />
          <meshStandardMaterial
            color={island.color}
            metalness={0.3}
            roughness={0.3}
          />
        </mesh>

        {/* Label */}
        <Text
          position={[0, 1.3, 0]}
          fontSize={0.22}
          color="#ffffff"
          anchorX="center"
        >
          {island.title}
        </Text>

      </group>
    </Float>
  );
}

export default function Islands({ onSelect }) {
  return (
    <group>
      {islands.map((island) => (
        <Island
          key={island.id}
          island={island}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}
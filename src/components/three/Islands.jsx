import { useMemo } from "react";
import { Float, Text } from "@react-three/drei";
import Waterfall from "./Waterfall";


const COLORS = {
  grass: "#789b69",
  grassLight: "#98b889",
  earth: "#69594e",
  rock: "#77747b",
  water: "#78cbd0",
  wood: "#765448",
  sakura: "#e7a9c1",
  sakuraLight: "#f6d1df",
  torii: "#b94c52",
};

function Grass({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      {[-0.12, 0, 0.12].map((x, i) => (
        <mesh
          key={i}
          position={[x, 0.12, 0]}
          rotation={[0, 0, x * -2]}
          castShadow
        >
          <coneGeometry args={[0.055, 0.28, 4]} />
          <meshStandardMaterial color="#a2c28c" />
        </mesh>
      ))}
    </group>
  );
}

function Rock({ position, scale = 1 }) {
  return (
    <mesh
      position={position}
      scale={scale}
      rotation={[0.2, 0.4, 0.1]}
      castShadow
      receiveShadow
    >
      <dodecahedronGeometry args={[0.3, 0]} />
      <meshStandardMaterial
        color={COLORS.rock}
        roughness={1}
        flatShading
      />
    </mesh>
  );
}

function SakuraTree({ position, scale = 1 }) {
  const blossoms = useMemo(
    () => [
      [-0.35, 1.75, 0],
      [0.35, 1.8, 0],
      [0, 2.1, 0],
      [0, 1.7, 0.4],
      [0, 1.7, -0.4],
      [-0.3, 2.15, 0.2],
      [0.3, 2.1, -0.2],
    ],
    []
  );

  return (
    <group position={position} scale={scale}>

      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.2, 1.6, 7]} />
        <meshStandardMaterial color={COLORS.wood} />
      </mesh>

      {blossoms.map((pos, index) => (
        <mesh
          key={index}
          position={pos}
          castShadow
        >
          <icosahedronGeometry args={[0.55, 1]} />
          <meshStandardMaterial
            color={
              index % 2 === 0
                ? COLORS.sakura
                : COLORS.sakuraLight
            }
            roughness={0.9}
            flatShading
          />
        </mesh>
      ))}

    </group>
  );
}

function Torii({ position }) {
  return (
    <group position={position}>

      {[-0.7, 0.7].map((x) => (
        <mesh
          key={x}
          position={[x, 0.95, 0]}
          castShadow
        >
          <boxGeometry args={[0.16, 1.9, 0.18]} />
          <meshStandardMaterial color={COLORS.torii} />
        </mesh>
      ))}

      <mesh position={[0, 1.9, 0]} castShadow>
        <boxGeometry args={[2, 0.2, 0.3]} />
        <meshStandardMaterial color={COLORS.torii} />
      </mesh>

      <mesh position={[0, 1.65, 0]} castShadow>
        <boxGeometry args={[1.65, 0.12, 0.2]} />
        <meshStandardMaterial color="#873c42" />
      </mesh>

      <mesh position={[0, 2.05, 0]} castShadow>
        <boxGeometry args={[2.25, 0.12, 0.35]} />
        <meshStandardMaterial color="#cf6369" />
      </mesh>

    </group>
  );
}

function JapaneseHouse({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>

      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 1.1, 1.3]} />
        <meshStandardMaterial color="#e4d8c5" />
      </mesh>

      <mesh position={[0, 1.25, 0]} castShadow>
        <coneGeometry args={[1.35, 0.85, 4]} />
        <meshStandardMaterial
          color="#494b56"
          roughness={0.9}
          flatShading
        />
      </mesh>

      <mesh position={[0, 0.45, 0.67]}>
        <boxGeometry args={[0.45, 0.9, 0.04]} />
        <meshStandardMaterial color="#775448" />
      </mesh>

      <mesh position={[-0.48, 0.7, 0.67]}>
        <boxGeometry args={[0.3, 0.4, 0.04]} />
        <meshStandardMaterial color="#b6d1ce" />
      </mesh>

      <mesh position={[0.48, 0.7, 0.67]}>
        <boxGeometry args={[0.3, 0.4, 0.04]} />
        <meshStandardMaterial color="#b6d1ce" />
      </mesh>

    </group>
  );
}

function IslandBase({ radius = 3 }) {
  return (
    <group>

      <mesh position={[0, -0.35, 0]} castShadow receiveShadow>
        <cylinderGeometry
          args={[radius, radius * 0.65, 1.1, 12]}
        />
        <meshStandardMaterial
          color={COLORS.earth}
          roughness={1}
          flatShading
        />
      </mesh>

      <mesh position={[0, 0.23, 0]} receiveShadow>
        <cylinderGeometry
          args={[radius, radius, 0.12, 12]}
        />
        <meshStandardMaterial
          color={COLORS.grass}
          roughness={1}
          flatShading
        />
      </mesh>

    </group>
  );
}

function Pond() {
  return (
    <group position={[0.65, 0.31, 0.35]}>

      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.9, 40]} />
        <meshStandardMaterial
          color={COLORS.water}
          metalness={0.1}
          roughness={0.18}
          transparent
          opacity={0.92}
        />
      </mesh>

      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;

        return (
          <Rock
            key={i}
            position={[
              Math.cos(angle) * 0.95,
              0.05,
              Math.sin(angle) * 0.95,
            ]}
            scale={0.5}
          />
        );
      })}

    </group>
  );
}

const islandData = [
  {
    id: "github",
    title: "Development",
    position: [-3.5, 0, 0],
    scale: 1,
  },
  {
    id: "drawings",
    title: "Creativity",
    position: [3.5, -0.4, -1],
    scale: 0.7,
  },
  {
    id: "motorcycle",
    title: "Motorcycles",
    position: [3.2, -0.8, 3.5],
    scale: 0.65,
  },
  {
    id: "research",
    title: "Research",
    position: [-2.5, -0.6, 4.5],
    scale: 0.65,
  },
];

function GardenIsland({ island, onSelect }) {
  return (
    <Float
      speed={0.5}
      rotationIntensity={0.015}
      floatIntensity={0.08}
    >
      <group
        position={island.position}
        scale={island.scale}
      >

        <IslandBase />

        <Pond />

        <Waterfall
        position={[2.5, -2.1, 0.5]}
        width={1.1}
        height={4.5}
        />

        <SakuraTree
          position={[-1.7, 0.3, -1]}
          scale={0.9}
        />

        <SakuraTree
          position={[1.6, 0.3, -1.5]}
          scale={0.7}
        />

        <Torii position={[-0.7, 0.3, 1.4]} />

        <JapaneseHouse
          position={[1.3, 0.3, -1.2]}
          scale={0.7}
        />

        {[
          [-2, 0.3, 0.5],
          [2, 0.3, 1],
          [-1, 0.3, -2],
          [1.5, 0.3, 2],
          [-2.2, 0.3, -1],
        ].map((pos, i) => (
          <Grass key={i} position={pos} />
        ))}

        <Text
          position={[0, 3.4, 0]}
          fontSize={0.35}
          color="#f6d1df"
          anchorX="center"
          outlineWidth={0.012}
          outlineColor="#28232b"
        >
          {island.title}
        </Text>

        {/* Invisible clickable area */}
        <mesh
          position={[0, 1.3, 0]}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(island.id);
          }}
        >
          <sphereGeometry args={[3.2, 16, 12]} />
          <meshBasicMaterial
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>

      </group>
    </Float>
  );
}

export default function Islands({ onSelect }) {
  return (
    <group>
      {islandData.map((island) => (
        <GardenIsland
          key={island.id}
          island={island}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}
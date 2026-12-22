import { Text } from "@react-three/drei";

import NoemiAvatar from "../characters/NoemiAvatar";
import Cat from "../characters/Cat";

function Box({ position, size, color, onClick }) {
  return (
    <mesh
      position={position}
      castShadow
      receiveShadow
      onClick={
        onClick
          ? (event) => {
              event.stopPropagation();
              onClick();
            }
          : undefined
      }
    >
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={0.85}
      />
    </mesh>
  );
}

export default function PersonalRoom({
  position = [0, 0, 0],
  scale = 1,
  onSelect,
}) {
  return (
    <group position={position} scale={scale}>
      <Box
        position={[0, -0.12, 0]}
        size={[5.5, 0.24, 4.5]}
        color="#8c746f"
      />

      <Box
        position={[0, 1.4, -2.25]}
        size={[5.5, 2.8, 0.16]}
        color="#d9c6c8"
      />

      <Box
        position={[-2.75, 1.4, 0]}
        size={[0.16, 2.8, 4.5]}
        color="#cbb8c2"
      />

      {/* Desk */}
      <Box
        position={[1.25, 0.82, -1.4]}
        size={[2.1, 0.12, 0.9]}
        color="#70545a"
      />

      {[-0.85, 0.85].map((x) => (
        <Box
          key={x}
          position={[1.25 + x, 0.4, -1.4]}
          size={[0.1, 0.8, 0.1]}
          color="#493940"
        />
      ))}

      {/* Monitor */}
      <Box
        position={[1.25, 1.35, -1.65]}
        size={[1.1, 0.7, 0.1]}
        color="#191a22"
        onClick={() => onSelect?.("computer")}
      />

      <Box
        position={[1.25, 1.35, -1.59]}
        size={[0.95, 0.55, 0.02]}
        color="#b56e93"
        onClick={() => onSelect?.("computer")}
      />

      {/* Bed */}
      <Box
        position={[-1.35, 0.32, 0.45]}
        size={[1.55, 0.45, 2.3]}
        color="#e8d8dd"
      />

      <Box
        position={[-1.35, 0.58, -0.35]}
        size={[1.35, 0.15, 0.5]}
        color="#f7f1f2"
      />

      {/* Shelf */}
      <Box
        position={[2.1, 1.2, 0.55]}
        size={[0.75, 2.3, 0.55]}
        color="#72565d"
        onClick={() => onSelect?.("books")}
      />

      {/* Wall art */}
      <Box
        position={[-1.1, 1.8, -2.12]}
        size={[0.9, 0.7, 0.06]}
        color="#e9a9c2"
        onClick={() => onSelect?.("drawings")}
      />

      <NoemiAvatar
        position={[0.1, 0.05, 0.6]}
        scale={0.85}
        onSelect={onSelect}
      />

      <Cat
        name="Oreo"
        position={[-0.5, 0.02, 1.4]}
        scale={0.7}
        spotColor="#242329"
        onSelect={onSelect}
      />

      <Cat
        name="Tais"
        position={[1.65, 0.02, 1.1]}
        scale={0.7}
        spotColor="#936b4e"
        onSelect={onSelect}
      />

      <Text
        position={[0, 3.25, 0]}
        fontSize={0.34}
        color="#e9a9c2"
        anchorX="center"
      >
        Noemi's Room
      </Text>
    </group>
  );
}
import { Text } from "@react-three/drei";

function Box({
  position,
  size,
  color,
  onClick,
}) {
  return (
    <mesh
      position={position}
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
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

export default function Room({ onSelect }) {
  return (
    <group position={[-3, 0, 0]}>

      {/* Floor */}
      <Box
        position={[0, -0.1, 0]}
        size={[5, 0.2, 5]}
        color="#24212b"
      />

      {/* Back wall */}
      <Box
        position={[0, 1.5, -2.5]}
        size={[5, 3, 0.15]}
        color="#34303d"
      />

      {/* Left wall */}
      <Box
        position={[-2.5, 1.5, 0]}
        size={[0.15, 3, 5]}
        color="#2d2935"
      />

      {/* Desk */}
      <Box
        position={[0, 0.75, -1.5]}
        size={[2.5, 0.15, 0.9]}
        color="#785a62"
      />

      {/* Desk legs */}
      <Box
        position={[-1, 0.35, -1.5]}
        size={[0.12, 0.7, 0.12]}
        color="#4a4048"
      />

      <Box
        position={[1, 0.35, -1.5]}
        size={[0.12, 0.7, 0.12]}
        color="#4a4048"
      />

      {/* Computer */}
      <Box
        position={[0, 1.3, -1.7]}
        size={[1.2, 0.75, 0.12]}
        color="#111116"
        onClick={() => onSelect("computer")}
      />

      {/* Computer screen */}
      <Box
        position={[0, 1.3, -1.62]}
        size={[1.05, 0.6, 0.02]}
        color="#e0708a"
        onClick={() => onSelect("computer")}
      />

      {/* Monitor stand */}
      <Box
        position={[0, 0.95, -1.7]}
        size={[0.12, 0.2, 0.12]}
        color="#17171d"
      />

      {/* Bookshelf */}
      <Box
        position={[1.8, 1.2, -2]}
        size={[0.8, 2.2, 0.5]}
        color="#5a454e"
        onClick={() => onSelect("books")}
      />

      {/* Books */}
      {[-0.25, 0, 0.25].map((offset) => (
        <Box
          key={offset}
          position={[1.8 + offset, 1.3, -1.7]}
          size={[0.15, 0.6, 0.2]}
          color="#e0708a"
          onClick={() => onSelect("books")}
        />
      ))}

      {/* Wall artwork */}
      <Box
        position={[-1.4, 1.8, -2.4]}
        size={[0.9, 0.9, 0.08]}
        color="#e0708a"
        onClick={() => onSelect("drawings")}
      />

      {/* Room label */}
      <Text
        position={[0, 3.4, -2]}
        fontSize={0.35}
        color="#f2a7b8"
        anchorX="center"
      >
        Noemi's Room
      </Text>

    </group>
  );
}
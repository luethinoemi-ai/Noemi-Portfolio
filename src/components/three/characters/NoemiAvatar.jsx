export default function NoemiAvatar({
  position = [0, 0, 0],
  scale = 1,
  onSelect,
}) {
  return (
    <group
      position={position}
      scale={scale}
      onClick={(event) => {
        event.stopPropagation();
        onSelect?.("noemi");
      }}
    >
      <mesh position={[0, 1.25, 0]} castShadow>
        <sphereGeometry args={[0.28, 20, 16]} />
        <meshStandardMaterial color="#f2c8ae" />
      </mesh>

      <mesh position={[0, 1.47, -0.07]} castShadow>
        <sphereGeometry args={[0.29, 16, 12]} />
        <meshStandardMaterial color="#e5c67e" />
      </mesh>

      <mesh
        position={[0, 1.3, -0.22]}
        scale={[1, 1.4, 0.55]}
      >
        <sphereGeometry args={[0.3, 16, 12]} />
        <meshStandardMaterial color="#e5c67e" />
      </mesh>

      {[-0.1, 0.1].map((x) => (
        <mesh
          key={x}
          position={[x, 1.27, 0.255]}
        >
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color="#6496d4" />
        </mesh>
      ))}

      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.27, 0.75, 8]} />
        <meshStandardMaterial color="#34313d" />
      </mesh>

      {[-0.14, 0.14].map((x) => (
        <mesh
          key={`leg-${x}`}
          position={[x, 0.23, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.085, 0.095, 0.48, 8]} />
          <meshStandardMaterial color="#24242e" />
        </mesh>
      ))}

      {[-0.28, 0.28].map((x) => (
        <mesh
          key={`arm-${x}`}
          position={[x, 0.77, 0]}
          rotation={[0, 0, x > 0 ? -0.12 : 0.12]}
          castShadow
        >
          <cylinderGeometry args={[0.07, 0.075, 0.65, 8]} />
          <meshStandardMaterial color="#34313d" />
        </mesh>
      ))}
    </group>
  );
}
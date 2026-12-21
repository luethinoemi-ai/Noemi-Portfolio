import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function FloatingShape({ color, reducedMotion }) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (!meshRef.current || reducedMotion) return;

    meshRef.current.rotation.x += delta * 0.08;
    meshRef.current.rotation.y += delta * 0.12;

    meshRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.6) * 0.12;

    meshRef.current.rotation.y +=
      (state.pointer.x * 0.15 - meshRef.current.rotation.y) *
      Math.min(delta, 0.05) * 0.15;
  });

  return (
    <mesh ref={meshRef} rotation={[0.25, 0.4, 0]}>
      <icosahedronGeometry args={[1.5, 1]} />
      <meshStandardMaterial
        color={color}
        metalness={0.65}
        roughness={0.25}
        flatShading
      />
    </mesh>
  );
}

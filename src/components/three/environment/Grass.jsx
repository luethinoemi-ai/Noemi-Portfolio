import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Grass({
  count = 350,
  radius = 2.5,
  position = [0, 0.3, 0],
  color = "#8fb879",
  windStrength = 0.08,
}) {
  const meshRef = useRef();

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const blades = useMemo(() => {
    const result = [];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.sqrt(Math.random()) * radius;

      result.push({
        x: Math.cos(angle) * distance,
        z: Math.sin(angle) * distance,
        height: 0.15 + Math.random() * 0.25,
        rotation: Math.random() * Math.PI * 2,
        phase: Math.random() * Math.PI * 2,
        scale: 0.6 + Math.random() * 0.8,
      });
    }

    return result;
  }, [count, radius]);

  const geometry = useMemo(() => {
    const shape = new THREE.ConeGeometry(0.035, 0.35, 3);

    shape.translate(0, 0.175, 0);

    return shape;
  }, []);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        roughness: 1,
        metalness: 0,
        side: THREE.DoubleSide,
      }),
    [color]
  );

  useFrame((state) => {
    if (!meshRef.current) return;

    const time = state.clock.elapsedTime;

    blades.forEach((blade, index) => {
      const wind =
        Math.sin(time * 1.2 + blade.phase) *
        windStrength;

      dummy.position.set(
        blade.x,
        0,
        blade.z
      );

      dummy.rotation.set(
        wind,
        blade.rotation,
        wind * 0.5
      );

      dummy.scale.set(
        blade.scale,
        blade.height / 0.35,
        blade.scale
      );

      dummy.updateMatrix();

      meshRef.current.setMatrixAt(
        index,
        dummy.matrix
      );
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group position={position}>
      <instancedMesh
        ref={meshRef}
        args={[geometry, material, count]}
        frustumCulled={false}
      />
    </group>
  );
}
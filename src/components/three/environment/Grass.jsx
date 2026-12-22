import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createRandom(seed) {
  let value = seed >>> 0;

  return () => {
    value = (1664525 * value + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export default function Grass({
  count = 350,
  radius = 2.5,
  position = [0, 0.3, 0],
  color = "#8fb879",
  windStrength = 0.08,
  seed = 42,
}) {
  const meshRef = useRef(null);

  const dummy = useMemo(
    () => new THREE.Object3D(),
    []
  );

  const blades = useMemo(() => {
    const random = createRandom(seed);
    const result = [];

    for (let i = 0; i < count; i++) {
      const angle = random() * Math.PI * 2;
      const distance = Math.sqrt(random()) * radius;

      result.push({
        x: Math.cos(angle) * distance,
        z: Math.sin(angle) * distance,
        height: 0.15 + random() * 0.25,
        rotation: random() * Math.PI * 2,
        phase: random() * Math.PI * 2,
        scale: 0.6 + random() * 0.8,
      });
    }

    return result;
  }, [count, radius, seed]);

  const geometry = useMemo(() => {
    const shape = new THREE.ConeGeometry(
      0.025,
      0.35,
      3
    );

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

      dummy.position.set(blade.x, 0, blade.z);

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
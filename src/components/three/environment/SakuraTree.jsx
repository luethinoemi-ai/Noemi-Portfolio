import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function randomGenerator(seed) {
  let value = seed >>> 0;

  return () => {
    value = (1664525 * value + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export default function SakuraTree({
  position = [0, 0, 0],
  scale = 1,
  seed = 10,
  windStrength = 0.012,
  pink = "#e9a9c2",
  lightPink = "#f5cfdf",
}) {
  const crownRef = useRef();

  const tree = useMemo(() => {
    const random = randomGenerator(seed);
    const blossoms = [];

    const height = 1.65 + random() * 0.35;

    for (let i = 0; i < 130; i++) {
      const angle = random() * Math.PI * 2;
      const radius = Math.sqrt(random()) * 1.35;

      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;

      const y =
        height +
        0.35 +
        Math.sqrt(Math.max(0, 1 - radius / 1.5)) *
          0.65 +
        (random() - 0.5) * 0.55;

      blossoms.push({
        position: [x, y, z],
        scale: [
          0.16 + random() * 0.15,
          0.13 + random() * 0.12,
          0.16 + random() * 0.15,
        ],
        color: random() > 0.45 ? pink : lightPink,
      });
    }

    return { height, blossoms };
  }, [seed, pink, lightPink]);

  const geometry = useMemo(
    () => new THREE.IcosahedronGeometry(1, 1),
    []
  );

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        vertexColors: false,
        roughness: 0.95,
        flatShading: true,
      }),
    []
  );

  const meshRef = useRef();

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useMemo(() => {
    return tree.blossoms;
  }, [tree]);

  useFrame((state) => {
    if (crownRef.current) {
      crownRef.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 0.45 + seed) *
        windStrength;
    }
  });

  const setMesh = (mesh) => {
    meshRef.current = mesh;

    if (!mesh) return;

    tree.blossoms.forEach((blossom, index) => {
      dummy.position.set(...blossom.position);
      dummy.scale.set(...blossom.scale);
      dummy.rotation.set(0, index * 0.37, 0);
      dummy.updateMatrix();

      mesh.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(
        index,
        new THREE.Color(blossom.color)
      );
    });

    mesh.instanceMatrix.needsUpdate = true;

    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  };

  return (
    <group position={position} scale={scale}>
      <mesh
        position={[0, tree.height / 2, 0]}
        castShadow
      >
        <cylinderGeometry
          args={[0.1, 0.2, tree.height, 8]}
        />
        <meshStandardMaterial
          color="#76534b"
          roughness={1}
        />
      </mesh>

      <group ref={crownRef}>
        <instancedMesh
          ref={setMesh}
          args={[geometry, material, tree.blossoms.length]}
          castShadow
          receiveShadow
        />
      </group>
    </group>
  );
}
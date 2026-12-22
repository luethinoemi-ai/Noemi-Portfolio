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

function Branch({
  start,
  end,
  radius = 0.08,
  color = "#72534d",
}) {
  const { position, rotation, length } = useMemo(() => {
    const startVector = new THREE.Vector3(...start);
    const endVector = new THREE.Vector3(...end);

    const direction = new THREE.Vector3()
      .subVectors(endVector, startVector);

    const length = direction.length();

    const midpoint = new THREE.Vector3()
      .addVectors(startVector, endVector)
      .multiplyScalar(0.5);

    const quaternion = new THREE.Quaternion()
      .setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        direction.clone().normalize()
      );

    const euler = new THREE.Euler()
      .setFromQuaternion(quaternion);

    return {
      position: midpoint.toArray(),
      rotation: [euler.x, euler.y, euler.z],
      length,
    };
  }, [start, end]);

  return (
    <mesh
      position={position}
      rotation={rotation}
      castShadow
    >
      <cylinderGeometry
        args={[radius * 0.65, radius, length, 7]}
      />

      <meshStandardMaterial
        color={color}
        roughness={1}
      />
    </mesh>
  );
}

function BlossomCluster({
  position,
  scale,
  color,
}) {
  return (
    <mesh
      position={position}
      scale={scale}
      castShadow
    >
      <icosahedronGeometry args={[1, 1]} />

      <meshStandardMaterial
        color={color}
        roughness={0.95}
        flatShading
      />
    </mesh>
  );
}

export default function SakuraTree({
  position = [0, 0, 0],
  scale = 1,
  seed = 10,
  windStrength = 0.025,
  pink = "#e9a9c2",
  lightPink = "#f5cfdf",
  trunkColor = "#76534b",
}) {
  const crownRef = useRef();

  const tree = useMemo(() => {
    const random = createRandom(seed);

    const branches = [];
    const blossoms = [];

    const trunkHeight = 1.7 + random() * 0.4;

    const branchCount = 7;

    for (let i = 0; i < branchCount; i++) {
      const angle =
        (i / branchCount) * Math.PI * 2 +
        random() * 0.3;

      const length = 0.75 + random() * 0.65;

      const start = [
        0,
        trunkHeight * (0.65 + random() * 0.25),
        0,
      ];

      const end = [
        Math.cos(angle) * length,
        trunkHeight + random() * 0.65,
        Math.sin(angle) * length,
      ];

      branches.push({
        start,
        end,
        radius: 0.055 + random() * 0.035,
      });

      const clusterCount = 3 + Math.floor(random() * 3);

      for (let j = 0; j < clusterCount; j++) {
        const offset = [
          (random() - 0.5) * 0.55,
          (random() - 0.5) * 0.45,
          (random() - 0.5) * 0.55,
        ];

        blossoms.push({
          position: [
            end[0] + offset[0],
            end[1] + offset[1],
            end[2] + offset[2],
          ],
          scale: [
            0.35 + random() * 0.25,
            0.28 + random() * 0.22,
            0.35 + random() * 0.25,
          ],
          color: random() > 0.45 ? pink : lightPink,
        });
      }
    }

    return {
      trunkHeight,
      branches,
      blossoms,
    };
  }, [seed, pink, lightPink]);

  useFrame((state) => {
    if (!crownRef.current) return;

    const time = state.clock.elapsedTime;

    crownRef.current.rotation.z =
      Math.sin(time * 0.55 + seed) * windStrength;

    crownRef.current.rotation.x =
      Math.cos(time * 0.4 + seed) *
      windStrength *
      0.5;
  });

  return (
    <group position={position} scale={scale}>

      {/* Main trunk */}
      <mesh
        position={[0, tree.trunkHeight / 2, 0]}
        castShadow
      >
        <cylinderGeometry
          args={[
            0.11,
            0.19,
            tree.trunkHeight,
            8,
          ]}
        />

        <meshStandardMaterial
          color={trunkColor}
          roughness={1}
        />
      </mesh>

      {/* Branches and blossoms */}
      <group ref={crownRef}>

        {tree.branches.map((branch, index) => (
          <Branch
            key={`branch-${index}`}
            start={branch.start}
            end={branch.end}
            radius={branch.radius}
            color={trunkColor}
          />
        ))}

        {tree.blossoms.map((blossom, index) => (
          <BlossomCluster
            key={`blossom-${index}`}
            position={blossom.position}
            scale={blossom.scale}
            color={blossom.color}
          />
        ))}

      </group>

    </group>
  );
}
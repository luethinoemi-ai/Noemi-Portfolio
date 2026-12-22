import { useMemo } from "react";
import * as THREE from "three";

function createTerrainGeometry({
  radius,
  depth,
  seed,
  segments,
}) {
  const vertices = [];
  const indices = [];

  const rings = [
    { y: 0.18, scale: 0.96 },
    { y: 0.05, scale: 1.0 },
    { y: -0.28, scale: 0.91 },
    { y: -0.75, scale: 0.72 },
    { y: -1.25, scale: 0.48 },
    { y: -depth, scale: 0.04 },
  ];

  function noise(angle, ring) {
    return (
      Math.sin(angle * 3 + seed) * 0.09 +
      Math.sin(angle * 7 + seed * 1.7) * 0.045 +
      Math.cos(angle * 11 + ring) * 0.025
    );
  }

  rings.forEach((ring, ringIndex) => {
    for (let i = 0; i < segments; i++) {
      const angle = (i / segments) * Math.PI * 2;

      const variation = noise(angle, ringIndex);

      const r =
        radius * ring.scale * (1 + variation);

      vertices.push(
        Math.cos(angle) * r,
        ring.y,
        Math.sin(angle) * r
      );
    }
  });

  for (let ring = 0; ring < rings.length - 1; ring++) {
    for (let i = 0; i < segments; i++) {
      const next = (i + 1) % segments;

      const a = ring * segments + i;
      const b = ring * segments + next;
      const c = (ring + 1) * segments + i;
      const d = (ring + 1) * segments + next;

      indices.push(a, b, c);
      indices.push(b, d, c);
    }
  }

  const topCenter = vertices.length / 3;
  vertices.push(0, 0.18, 0);

  for (let i = 0; i < segments; i++) {
    const next = (i + 1) % segments;
    indices.push(topCenter, i, next);
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(vertices, 3)
  );

  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

export default function IslandTerrain({
  radius = 3,
  depth = 2.2,
  seed = 1,
  position = [0, 0, 0],
  grassColor = "#779b70",
  rockColor = "#655d61",
}) {
  const geometry = useMemo(
    () =>
      createTerrainGeometry({
        radius,
        depth,
        seed,
        segments: 48,
      }),
    [radius, depth, seed]
  );

  return (
    <group position={position}>

      <mesh
        geometry={geometry}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={rockColor}
          roughness={0.95}
          metalness={0}
          side={THREE.DoubleSide}
          flatShading
        />
      </mesh>

      <mesh
        position={[0, 0.19, 0]}
        receiveShadow
      >
        <cylinderGeometry
          args={[radius * 0.95, radius * 0.95, 0.08, 48]}
        />

        <meshStandardMaterial
          color={grassColor}
          roughness={1}
        />
      </mesh>

    </group>
  );
}
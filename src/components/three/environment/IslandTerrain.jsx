import { useMemo } from "react";
import * as THREE from "three";

function createTerrain(radius, depth, seed, segments = 64) {
  const positions = [];
  const colors = [];
  const indices = [];

  const grass = new THREE.Color("#87a879");
  const earth = new THREE.Color("#756256");
  const rock = new THREE.Color("#625d68");
  const darkRock = new THREE.Color("#393944");

  const rings = [
    { y: 0.24, r: 0.0 },
    { y: 0.24, r: 0.45 },
    { y: 0.20, r: 0.8 },
    { y: 0.12, r: 1.0 },
    { y: -0.02, r: 1.03 },
    { y: -0.22, r: 0.98 },
    { y: -0.48, r: 0.85 },
    { y: -0.85, r: 0.68 },
    { y: -1.25, r: 0.48 },
    { y: -1.8, r: 0.28 },
    { y: -depth, r: 0.025 },
  ];

  const random = (a, b) =>
    Math.sin(a * 12.9898 + b * 78.233 + seed * 4.71);

  rings.forEach((ring, ringIndex) => {
    for (let i = 0; i < segments; i++) {
      const angle = (i / segments) * Math.PI * 2;

      const variation =
        Math.sin(angle * 5 + seed) * 0.055 +
        Math.cos(angle * 9 + seed * 0.7) * 0.035 +
        Math.sin(angle * 13 + ringIndex) * 0.02;

      const r = radius * ring.r * (1 + variation);

      const heightVariation =
        ringIndex > 3
          ? random(i, ringIndex) * 0.055
          : 0;

      positions.push(
        Math.cos(angle) * r,
        ring.y + heightVariation,
        Math.sin(angle) * r
      );

      let color;

      if (ringIndex <= 3) {
        color = grass.clone();
      } else if (ringIndex <= 5) {
        color = earth.clone();
      } else {
        const blend = Math.min(
          1,
          (ringIndex - 5) / 5
        );

        color = rock.clone().lerp(darkRock, blend);
      }

      const brightness =
        0.92 + random(i, ringIndex) * 0.06;

      color.multiplyScalar(brightness);

      colors.push(color.r, color.g, color.b);
    }
  });

  for (let ring = 0; ring < rings.length - 1; ring++) {
    for (let i = 0; i < segments; i++) {
      const next = (i + 1) % segments;

      const a = ring * segments + i;
      const b = ring * segments + next;
      const c = (ring + 1) * segments + i;
      const d = (ring + 1) * segments + next;

      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(colors, 3)
  );

  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

export default function IslandTerrain({
  radius = 3,
  depth = 2.5,
  seed = 1,
  position = [0, 0, 0],
}) {
  const geometry = useMemo(
    () => createTerrain(radius, depth, seed),
    [radius, depth, seed]
  );

  return (
    <mesh
      position={position}
      geometry={geometry}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        vertexColors
        roughness={0.95}
        metalness={0}
        flatShading
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
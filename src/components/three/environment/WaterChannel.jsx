import { useMemo } from "react";
import * as THREE from "three";

export default function WaterChannel({
  start = [1.5, 0.27, 0.25],
  end = [3.15, 0.27, 0.25],
  width = 0.45,
}) {
  const geometry = useMemo(() => {
    const points = [
      new THREE.Vector3(...start),
      new THREE.Vector3(
        (start[0] + end[0]) / 2,
        start[1] - 0.015,
        start[2] + 0.08
      ),
      new THREE.Vector3(...end),
    ];

    const curve = new THREE.CatmullRomCurve3(points);

    const vertices = [];
    const indices = [];

    const segments = 40;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const point = curve.getPoint(t);
      const tangent = curve.getTangent(t);

      const side = new THREE.Vector3(
        -tangent.z,
        0,
        tangent.x
      ).normalize();

      const halfWidth = width * (1 - t * 0.12) / 2;

      const left = point.clone().addScaledVector(
        side,
        halfWidth
      );

      const right = point.clone().addScaledVector(
        side,
        -halfWidth
      );

      vertices.push(...left.toArray());
      vertices.push(...right.toArray());

      if (i < segments) {
        const a = i * 2;

        indices.push(
          a, a + 2, a + 1,
          a + 1, a + 2, a + 3
        );
      }
    }

    const result = new THREE.BufferGeometry();

    result.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3)
    );

    result.setIndex(indices);
    result.computeVertexNormals();

    return result;
  }, [start, end, width]);

  return (
    <mesh geometry={geometry}>
      <meshPhysicalMaterial
        color="#79d4dc"
        roughness={0.16}
        metalness={0.05}
        transparent
        opacity={0.92}
        clearcoat={0.9}
        clearcoatRoughness={0.1}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}
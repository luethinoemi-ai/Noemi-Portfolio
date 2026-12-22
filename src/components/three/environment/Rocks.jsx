import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function createRandom(seed) {
  let value = seed >>> 0;

  return () => {
    value = (1664525 * value + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export default function Rocks({
  count = 45,
  radius = 2.5,
  position = [0, 0.3, 0],
  color = "#77747b",
  minScale = 0.12,
  maxScale = 0.4,
  seed = 12,
  castShadow = true,
}) {
  const meshRef = useRef();

  const geometry = useMemo(
    () => new THREE.DodecahedronGeometry(1, 0),
    []
  );

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.95,
        metalness: 0,
        flatShading: true,
      }),
    [color]
  );

  const rocks = useMemo(() => {
    const random = createRandom(seed);
    const result = [];

    for (let i = 0; i < count; i++) {
      const angle = random() * Math.PI * 2;

      const distance =
        Math.sqrt(random()) * radius;

      const scale =
        minScale +
        random() * (maxScale - minScale);

      result.push({
        position: [
          Math.cos(angle) * distance,
          scale * 0.45,
          Math.sin(angle) * distance,
        ],

        rotation: [
          random() * Math.PI,
          random() * Math.PI,
          random() * Math.PI,
        ],

        scale: [
          scale * (0.7 + random() * 0.6),
          scale * (0.5 + random() * 0.8),
          scale * (0.7 + random() * 0.6),
        ],

        colorVariation: 0.75 + random() * 0.4,
      });
    }

    return result;
  }, [
    count,
    radius,
    minScale,
    maxScale,
    seed,
  ]);

  useEffect(() => {
    if (!meshRef.current) return;

    const dummy = new THREE.Object3D();
    const baseColor = new THREE.Color(color);

    rocks.forEach((rock, index) => {
      dummy.position.set(...rock.position);
      dummy.rotation.set(...rock.rotation);
      dummy.scale.set(...rock.scale);

      dummy.updateMatrix();

      meshRef.current.setMatrixAt(
        index,
        dummy.matrix
      );

      const instanceColor = baseColor
        .clone()
        .multiplyScalar(rock.colorVariation);

      meshRef.current.setColorAt(
        index,
        instanceColor
      );
    });

    meshRef.current.instanceMatrix.needsUpdate = true;

    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }

    meshRef.current.computeBoundingSphere();
  }, [rocks, color]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return (
    <group position={position}>
      <instancedMesh
        ref={meshRef}
        args={[geometry, material, count]}
        castShadow={castShadow}
        receiveShadow
      />
    </group>
  );
}
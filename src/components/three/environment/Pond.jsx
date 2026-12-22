import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createPondGeometry(radiusX, radiusZ, segments = 64) {
  const shape = new THREE.Shape();

  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;

    const variation =
      1 +
      Math.sin(angle * 3) * 0.08 +
      Math.cos(angle * 5) * 0.045 +
      Math.sin(angle * 8) * 0.025;

    const x = Math.cos(angle) * radiusX * variation;
    const y = Math.sin(angle) * radiusZ * variation;

    if (i === 0) {
      shape.moveTo(x, y);
    } else {
      shape.lineTo(x, y);
    }
  }

  shape.closePath();

  const geometry = new THREE.ShapeGeometry(shape, segments);

  geometry.rotateX(-Math.PI / 2);

  return geometry;
}

function ShoreRock({ position, scale, rotation }) {
  return (
    <mesh
      position={position}
      rotation={rotation}
      scale={scale}
      castShadow
      receiveShadow
    >
      <dodecahedronGeometry args={[1, 0]} />

      <meshStandardMaterial
        color="#8b8990"
        roughness={1}
        flatShading
      />
    </mesh>
  );
}

export default function Pond({
  position = [0, 0.35, 0],
  radiusX = 1.2,
  radiusZ = 0.85,
  color = "#74cbd2",
  shoreColor = "#6f8f79",
  seed = 12,
}) {
  const waterRef = useRef();

  const geometry = useMemo(
    () => createPondGeometry(radiusX, radiusZ),
    [radiusX, radiusZ]
  );

  const rocks = useMemo(() => {
    const result = [];

    for (let i = 0; i < 22; i++) {
      const angle = (i / 22) * Math.PI * 2;

      const variation =
        1 +
        Math.sin(angle * 3) * 0.08 +
        Math.cos(angle * 5) * 0.045 +
        Math.sin(angle * 8) * 0.025;

      const distance = 1.06 + Math.sin(i * 3 + seed) * 0.04;

      result.push({
        position: [
          Math.cos(angle) * radiusX * variation * distance,
          0.015,
          Math.sin(angle) * radiusZ * variation * distance,
        ],

        scale: [
          0.12 + (i % 3) * 0.035,
          0.08 + (i % 4) * 0.02,
          0.13 + (i % 5) * 0.025,
        ],

        rotation: [
          0,
          angle,
          Math.sin(i * 2.7) * 0.25,
        ],
      });
    }

    return result;
  }, [radiusX, radiusZ, seed]);

  useFrame((state) => {
    if (!waterRef.current) return;

    const time = state.clock.elapsedTime;

    waterRef.current.material.opacity =
      0.88 + Math.sin(time * 0.7) * 0.025;
  });

  return (
    <group position={position}>

      <mesh
        position={[0, -0.055, 0]}
        receiveShadow
      >
        <cylinderGeometry
          args={[
            Math.max(radiusX, radiusZ) * 1.12,
            Math.max(radiusX, radiusZ) * 1.15,
            0.08,
            64,
          ]}
        />

        <meshStandardMaterial
          color={shoreColor}
          roughness={1}
        />
      </mesh>

      <mesh
        ref={waterRef}
        geometry={geometry}
        receiveShadow
      >
        <meshPhysicalMaterial
          color={color}
          metalness={0.05}
          roughness={0.18}
          transmission={0.15}
          thickness={0.25}
          transparent
          opacity={0.9}
          clearcoat={0.8}
          clearcoatRoughness={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>

      {rocks.map((rock, index) => (
        <ShoreRock
          key={index}
          position={rock.position}
          scale={rock.scale}
          rotation={rock.rotation}
        />
      ))}

    </group>
  );
}
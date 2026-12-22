import { useMemo } from "react";
import * as THREE from "three";

function Beam({
  start,
  end,
  radius = 0.1,
  color = "#b94850",
}) {
  const transform = useMemo(() => {
    const a = new THREE.Vector3(...start);
    const b = new THREE.Vector3(...end);

    const direction = new THREE.Vector3()
      .subVectors(b, a);

    const length = direction.length();

    const midpoint = new THREE.Vector3()
      .addVectors(a, b)
      .multiplyScalar(0.5);

    const quaternion = new THREE.Quaternion()
      .setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        direction.clone().normalize()
      );

    return {
      position: midpoint.toArray(),
      quaternion,
      length,
    };
  }, [start, end]);

  return (
    <mesh
      position={transform.position}
      quaternion={transform.quaternion}
      castShadow
      receiveShadow
    >
      <cylinderGeometry
        args={[radius, radius * 1.1, transform.length, 8]}
      />
      <meshStandardMaterial
        color={color}
        roughness={0.65}
      />
    </mesh>
  );
}

function CurvedTopBeam({
  width = 2.5,
  color = "#bd4b54",
}) {
  const geometry = useMemo(() => {
    const points = [];

    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const x = (t - 0.5) * width;

      const curve =
        Math.pow(Math.abs(t - 0.5) * 2, 2) * 0.14;

      points.push(
        new THREE.Vector3(x, curve, 0)
      );
    }

    const path = new THREE.CatmullRomCurve3(points);

    return new THREE.TubeGeometry(
      path,
      32,
      0.11,
      6,
      false
    );
  }, [width]);

  return (
    <mesh
      geometry={geometry}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        color={color}
        roughness={0.55}
        metalness={0.05}
      />
    </mesh>
  );
}

export default function Torii({
  position = [0, 0, 0],
  scale = 1,
  color = "#b94850",
  darkColor = "#6e3038",
  goldColor = "#d7b77b",
}) {
  return (
    <group position={position} scale={scale}>

      {[-0.8, 0.8].map((x) => (
        <mesh
          key={`foundation-${x}`}
          position={[x, 0.12, 0]}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[0.28, 0.33, 0.24, 8]} />
          <meshStandardMaterial
            color="#85818a"
            roughness={1}
            flatShading
          />
        </mesh>
      ))}

      <Beam
        start={[-0.8, 0.2, 0]}
        end={[-0.86, 2.45, 0]}
        radius={0.13}
        color={color}
      />

      <Beam
        start={[0.8, 0.2, 0]}
        end={[0.86, 2.45, 0]}
        radius={0.13}
        color={color}
      />

      <mesh
        position={[0, 1.8, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2.0, 0.15, 0.2]} />
        <meshStandardMaterial
          color={darkColor}
          roughness={0.6}
        />
      </mesh>

      <mesh
        position={[0, 2.38, 0]}
        castShadow
      >
        <boxGeometry args={[2.45, 0.18, 0.25]} />
        <meshStandardMaterial
          color={color}
          roughness={0.6}
        />
      </mesh>

      <group position={[0, 2.58, 0]}>
        <CurvedTopBeam
          width={2.8}
          color={darkColor}
        />
      </group>

      {[-0.8, 0.8].map((x) => (
        <mesh
          key={`gold-${x}`}
          position={[x, 1.78, 0.12]}
        >
          <boxGeometry args={[0.18, 0.07, 0.035]} />
          <meshStandardMaterial
            color={goldColor}
            metalness={0.35}
            roughness={0.4}
          />
        </mesh>
      ))}

      <mesh position={[0, 2.17, 0.15]}>
        <boxGeometry args={[0.38, 0.32, 0.045]} />
        <meshStandardMaterial
          color={darkColor}
          roughness={0.5}
        />
      </mesh>

    </group>
  );
}

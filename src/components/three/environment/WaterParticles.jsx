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

export default function WaterParticles({
  position = [0, 0, 0],
  count = 180,
  width = 1.3,
  height = 4.5,
  color = "#b8f1ff",
  speed = 1.5,
  spread = 0.35,
  reducedMotion = false,
}) {
  const particlesRef = useRef();

  const dummy = useMemo(
    () => new THREE.Object3D(),
    []
  );

  const particleCount = Math.max(
    1,
    Math.min(500, Math.floor(count))
  );

  const particles = useMemo(() => {
    const random = createRandom(42);
    const result = [];

    for (let i = 0; i < particleCount; i++) {
      result.push({
        x: (random() - 0.5) * width,

        progress: random(),

        size: 0.012 + random() * 0.035,

        speed: 0.6 + random() * 0.8,

        phase: random() * Math.PI * 2,

        drift: (random() - 0.5) * spread,

        brightness: 0.7 + random() * 0.3,
      });
    }

    return result;
  }, [particleCount, width, spread]);

  useFrame((state) => {
    if (!particlesRef.current) return;

    const time = reducedMotion
      ? 0
      : state.clock.elapsedTime;

    particles.forEach((particle, index) => {
      const progress =
        (particle.progress +
          time * speed * particle.speed * 0.12) % 1;

      const y = -progress * height;

      const drift =
        Math.sin(
          time * 1.4 +
          particle.phase +
          progress * 5
        ) * particle.drift;

      const bottomSpread =
        Math.pow(progress, 3) * particle.drift * 2;

      const x =
        particle.x +
        drift +
        bottomSpread;

      const z =
        Math.sin(
          particle.phase +
          time * 0.8
        ) * 0.12;

      const fadeScale =
        1 - progress * 0.65;

      const size =
        particle.size * fadeScale;

      dummy.position.set(x, y, z);

      dummy.rotation.set(
        time * 0.2,
        particle.phase,
        0
      );

      dummy.scale.set(
        size,
        size * 1.7,
        size
      );

      dummy.updateMatrix();

      particlesRef.current.setMatrixAt(
        index,
        dummy.matrix
      );
    });

    particlesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group position={position}>
      <instancedMesh
        ref={particlesRef}
        args={[null, null, particleCount]}
        frustumCulled={false}
      >
        <icosahedronGeometry args={[1, 0]} />

        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.65}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </instancedMesh>
    </group>
  );
}
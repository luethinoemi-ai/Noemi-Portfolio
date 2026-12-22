import { Float, Text } from "@react-three/drei";

import IslandTerrain from "../environment/IslandTerrain";
import Grass from "../environment/Grass";
import Rocks from "../environment/Rocks";
import SakuraTree from "../environment/SakuraTree";
import Torii from "../environment/Torii";
import Pond from "../environment/Pond";
import WaterChannel from "../environment/WaterChannel";
import Waterfall from "../environment/Waterfall";
import WaterParticles from "../environment/WaterParticles";

function StonePath() {
  return (
    <group>
      {Array.from({ length: 9 }, (_, i) => {
        const t = i / 8;

        return (
          <mesh
            key={i}
            position={[
              -1.5 + t * 2.1,
              0.29,
              1.35 - Math.sin(t * Math.PI) * 0.35,
            ]}
            rotation={[0, t * 0.5, 0]}
            receiveShadow
          >
            <cylinderGeometry
              args={[0.16, 0.19, 0.045, 7]}
            />

            <meshStandardMaterial
              color="#a8a1a0"
              roughness={1}
              flatShading
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Lantern({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.12, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.25, 0.24, 6]} />
        <meshStandardMaterial color="#77747a" />
      </mesh>

      <mesh position={[0, 0.52, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.095, 0.65, 6]} />
        <meshStandardMaterial color="#85818a" />
      </mesh>

      <mesh position={[0, 0.92, 0]} castShadow>
        <boxGeometry args={[0.38, 0.36, 0.38]} />
        <meshStandardMaterial
          color="#f6d6ad"
          emissive="#e9a46c"
          emissiveIntensity={0.35}
        />
      </mesh>

      <mesh position={[0, 1.17, 0]} castShadow>
        <coneGeometry args={[0.34, 0.25, 4]} />
        <meshStandardMaterial color="#55515a" />
      </mesh>
    </group>
  );
}

export default function MainIsland({
  position = [0, 0, 0],
  scale = 1,
  onSelect,
  reducedMotion = false,
}) {
  return (
    <Float
      speed={reducedMotion ? 0 : 0.3}
      floatIntensity={reducedMotion ? 0 : 0.035}
      rotationIntensity={0}
    >
      <group position={position} scale={scale}>
        <IslandTerrain
          radius={3.4}
          depth={2.9}
          seed={21}
        />

        <Grass
          count={260}
          radius={2.85}
          position={[0, 0.25, 0]}
          color="#8baa79"
          windStrength={reducedMotion ? 0 : 0.018}
        />

        <Rocks
          count={13}
          radius={2.9}
          position={[0, 0.25, 0]}
          color="#807c83"
          minScale={0.08}
          maxScale={0.18}
          seed={34}
        />

        <SakuraTree
          position={[-2, 0.25, -1.1]}
          scale={1}
          seed={12}
          windStrength={reducedMotion ? 0 : 0.012}
        />

        <SakuraTree
          position={[0.2, 0.25, -2.1]}
          scale={0.8}
          seed={48}
          windStrength={reducedMotion ? 0 : 0.01}
        />

        <SakuraTree
          position={[-2.25, 0.25, 0.6]}
          scale={0.6}
          seed={91}
          windStrength={reducedMotion ? 0 : 0.008}
        />

        <Torii
          position={[-1.05, 0.25, 1.5]}
          scale={0.7}
        />

        <StonePath />

        <Lantern position={[-2.1, 0.25, 1.6]} />
        <Lantern position={[0.35, 0.25, 1.25]} />

        <Pond
          position={[1.45, 0.285, 0.25]}
          radiusX={0.95}
          radiusZ={0.72}
          color="#75cbd3"
          seed={21}
        />

        <WaterChannel
          start={[2.1, 0.29, 0.25]}
          end={[3.25, 0.29, 0.25]}
          width={0.48}
        />

        <group position={[3.28, -1.9, 0.25]}>
          <Waterfall
            width={0.95}
            height={4.3}
            colorA="#318ca5"
            colorB="#d4f8ff"
          />

          <WaterParticles
            position={[0, 2.15, 0.1]}
            count={130}
            width={0.95}
            height={4.3}
            speed={1.1}
            reducedMotion={reducedMotion}
          />
        </group>

        <Text
          position={[0, 4.2, 0]}
          fontSize={0.36}
          color="#f2a7b8"
          anchorX="center"
          outlineWidth={0.01}
          outlineColor="#201820"
        >
          Japanese Garden
        </Text>

        <mesh
          position={[0, 1.1, 0]}
          onClick={(event) => {
            event.stopPropagation();
            onSelect?.("main");
          }}
        >
          <sphereGeometry args={[3.3, 16, 12]} />
          <meshBasicMaterial
            transparent
            opacity={0}
            depthWrite={false}
            colorWrite={false}
          />
        </mesh>
      </group>
    </Float>
  );
}
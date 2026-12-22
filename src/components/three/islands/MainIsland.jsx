import { useMemo } from "react";
import { Float, Text } from "@react-three/drei";

import IslandTerrain from "../environment/IslandTerrain";
import Grass from "../environment/Grass";
import Rocks from "../environment/Rocks";
import SakuraTree from "../environment/SakuraTree";
import Torii from "../environment/Torii";
import Pond from "../environment/Pond";
import Waterfall from "../environment/Waterfall";
import WaterParticles from "../environment/WaterParticles";

export default function MainIsland({
  position = [0, 0, 0],
  scale = 1,
  onSelect,
  reducedMotion = false,
}) {
  const islandPosition = useMemo(
    () => position,
    [position]
  );

  const handleClick = (event) => {
    event.stopPropagation();

    if (onSelect) {
      onSelect("main");
    }
  };

  return (
    <Float
      speed={reducedMotion ? 0 : 0.35}
      rotationIntensity={reducedMotion ? 0 : 0.01}
      floatIntensity={reducedMotion ? 0 : 0.06}
    >
      <group
        position={islandPosition}
        scale={scale}
      >

        {/* ========================= */}
        {/* FLOATING TERRAIN          */}
        {/* ========================= */}

        <IslandTerrain
          radius={3.4}
          depth={2.7}
          seed={21}
          grassColor="#83a878"
          rockColor="#625b63"
        />

        {/* ========================= */}
        {/* ANIMATED GRASS            */}
        {/* ========================= */}

        <Grass
          count={550}
          radius={3.05}
          position={[0, 0.3, 0]}
          color="#9bbd87"
          windStrength={
            reducedMotion ? 0 : 0.035
          }
        />

        {/* ========================= */}
        {/* ROCKS                     */}
        {/* ========================= */}

        <Rocks
          count={55}
          radius={3.1}
          position={[0, 0.3, 0]}
          color="#79757d"
          minScale={0.08}
          maxScale={0.28}
          seed={34}
        />

        {/* ========================= */}
        {/* SAKURA TREES              */}
        {/* ========================= */}

        <SakuraTree
          position={[-1.8, 0.3, -1.3]}
          scale={0.85}
          seed={12}
          windStrength={
            reducedMotion ? 0 : 0.015
          }
        />

        <SakuraTree
          position={[1.9, 0.3, -1.4]}
          scale={0.65}
          seed={48}
          windStrength={
            reducedMotion ? 0 : 0.02
          }
        />

        <SakuraTree
          position={[-2.2, 0.3, 0.9]}
          scale={0.5}
          seed={91}
          windStrength={
            reducedMotion ? 0 : 0.012
          }
        />

        {/* ========================= */}
        {/* JAPANESE TORII            */}
        {/* ========================= */}

        <Torii
          position={[-0.9, 0.3, 1.7]}
          scale={0.75}
          color="#b94850"
          darkColor="#6e3038"
        />

        {/* ========================= */}
        {/* POND                      */}
        {/* ========================= */}

        <Pond
          position={[0.85, 0.34, 0.25]}
          radiusX={1.1}
          radiusZ={0.75}
          color="#75cbd3"
          shoreColor="#6d917c"
          seed={21}
        />

        {/* ========================= */}
        {/* WATERFALL                 */}
        {/* ========================= */}

        <group position={[3.1, -2.1, 0.25]}>

          <Waterfall
            position={[0, 0, 0]}
            width={1.1}
            height={4.4}
            colorA="#318ca5"
            colorB="#d4f8ff"
          />

          <WaterParticles
            position={[0, 2.2, 0.12]}
            count={180}
            width={1.1}
            height={4.4}
            color="#b8f1ff"
            speed={1.3}
            reducedMotion={reducedMotion}
          />

        </group>

        {/* ========================= */}
        {/* SMALL STONE PATH          */}
        {/* ========================= */}

        {Array.from({ length: 7 }, (_, index) => (
          <mesh
            key={`path-${index}`}
            position={[
              -0.8 + index * 0.25,
              0.34,
              1.0 - index * 0.14,
            ]}
            rotation={[
              0,
              index * 0.3,
              0,
            ]}
            receiveShadow
          >
            <cylinderGeometry
              args={[0.17, 0.2, 0.035, 7]}
            />

            <meshStandardMaterial
              color="#a7a1a0"
              roughness={1}
              flatShading
            />
          </mesh>
        ))}

        {/* ========================= */}
        {/* ISLAND LABEL              */}
        {/* ========================= */}

        <Text
          position={[0, 4.1, 0]}
          fontSize={0.38}
          color="#f2a7b8"
          anchorX="center"
          outlineWidth={0.012}
          outlineColor="#201820"
        >
          Japanese Garden
        </Text>

        {/* ========================= */}
        {/* INTERACTIVE AREA          */}
        {/* ========================= */}

        <mesh
          position={[0, 1.2, 0]}
          onClick={handleClick}
        >
          <sphereGeometry args={[3.5, 20, 16]} />

          <meshBasicMaterial
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>

      </group>
    </Float>
  );
}
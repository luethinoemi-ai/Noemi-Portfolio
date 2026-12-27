import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Sparkles } from "@react-three/drei";
import { Vector3 } from "three";
import { islands } from "../../data/world";
import { Island } from "./parts";
import { Creative, Dev, Gaming, Garden, Moto, Research, Room } from "./islands";

const content = { garden: Garden, room: Room, dev: Dev, creative: Creative, moto: Moto, research: Research, gaming: Gaming };
const overview = { target: new Vector3(0, -1, 0), offset: new Vector3(0, 20, 34) };
const close = new Vector3(3, 5, 10);

/* Fliegt sanft zur gewählten Insel, danach ist die Kamera wieder frei */
function CameraRig({ focus, animate }) {
  const controls = useThree((s) => s.controls);
  const size = useThree((s) => s.size);
  const goal = useRef(null);

  useEffect(() => {
    const zoom = Math.max(1, 1.25 / (size.width / size.height));
    const target = focus ? new Vector3(...islands[focus]).add(new Vector3(0, 0.5, 0)) : overview.target.clone();
    const offset = (focus ? close : overview.offset).clone().multiplyScalar(zoom);
    goal.current = { target, position: target.clone().add(offset) };
  }, [focus, size]);

  useFrame(({ camera }, delta) => {
    if (!goal.current || !controls) return;
    const k = animate ? 1 - Math.exp(-delta * 4) : 1;
    camera.position.lerp(goal.current.position, k);
    controls.target.lerp(goal.current.target, k);
    controls.update();
    if (camera.position.distanceTo(goal.current.position) < 0.05) goal.current = null;
  });

  useEffect(() => {
    if (!controls) return undefined;
    const stop = () => { goal.current = null; };
    controls.addEventListener("start", stop);
    return () => controls.removeEventListener("start", stop);
  }, [controls]);

  return null;
}

export default function WorldScene({ focus, onSelect, theme, animate, labels }) {
  const dark = theme !== "light";
  const background = dark ? "#0b0b0d" : "#f4f6f8";
  const hot = (id) => ({ id, label: labels.items[id][0], onSelect });

  return (
    <Canvas shadows="percentage" dpr={[1, 1.5]} camera={{ position: [0, 19, 34], fov: 42 }}>
      <color attach="background" args={[background]} />
      <hemisphereLight args={[dark ? "#c8ddff" : "#ffffff", "#8d6b74", dark ? 1.3 : 1.7]} />
      <directionalLight
        position={[10, 18, 10]}
        intensity={2.2}
        color="#ffe4d6"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-normalBias={0.03}
      />
      {Object.entries(islands).map(([key, position], i) => {
        const Content = content[key];
        return (
          <Island key={key} position={position} phase={i} animate={animate} label={labels.islands[key]} radius={key === "garden" ? 4 : 3}>
            <Content hot={hot} />
          </Island>
        );
      })}
      <Sparkles count={120} scale={[34, 12, 34]} size={4} speed={animate ? 0.3 : 0} color="#f2a7b8" />
      <OrbitControls makeDefault enablePan={false} minDistance={6} maxDistance={70} maxPolarAngle={1.5} />
      <CameraRig focus={focus} animate={animate} />
    </Canvas>
  );
}

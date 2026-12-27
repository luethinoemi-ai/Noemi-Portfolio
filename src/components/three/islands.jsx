import { Ball, Block, Cat, Cylinder, Hotspot, Lantern, Sakura, Torii } from "./parts";

export function Garden({ hot }) {
  return (
    <>
      <Cylinder args={[1.15, 1.15, 0.06, 24]} color="#78cbd0" position={[1.5, 0.03, 0.9]} />
      <group position={[1.5, 0.12, 0.9]} rotation={[0, 0.5, 0]}>
        {[-0.8, -0.4, 0, 0.4, 0.8].map((x) => (
          <Block key={x} size={[0.38, 0.07, 0.7]} color="#8a4b45" position={[x, 0.22 - x * x * 0.3, 0]} />
        ))}
      </group>
      <Torii position={[0, 0, 2.7]} />
      {[1.7, 1, 0.3, -0.4].map((z) => (
        <Cylinder key={z} args={[0.3, 0.3, 0.05, 8]} color="#b8b2ad" position={[-0.2, 0.03, z]} />
      ))}
      <Sakura position={[-2.4, 0, -0.8]} scale={1.2} />
      <Sakura position={[2.3, 0, -1.6]} scale={0.95} />
      <Lantern position={[-1, 0, 1.6]} />
      <Lantern position={[0.6, 0, -1]} />
      <Hotspot {...hot("noemi")} position={[-0.3, 0, -1.6]} height={2.2}>
        <Block size={[1.7, 1, 1.2]} color="#efe3d3" position={[0, 0.5, 0]} />
        <Block size={[0.4, 0.65, 0.05]} color="#6b4a42" position={[0, 0.33, 0.62]} />
        <mesh position={[0, 1.4, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[1.5, 0.8, 4]} />
          <meshStandardMaterial color="#3d3743" flatShading />
        </mesh>
      </Hotspot>
    </>
  );
}

export function Room({ hot }) {
  return (
    <>
      <Block size={[4, 0.1, 3.6]} color="#9a7460" position={[0, 0.05, 0]} />
      <Block size={[4, 2.3, 0.12]} color="#d9c3c9" position={[0, 1.2, -1.8]} />
      <Block size={[0.12, 2.3, 3.6]} color="#c9b1b9" position={[-2, 1.2, 0]} />
      <Hotspot {...hot("computer")} position={[0, 0, -1.2]} height={2}>
        <Block size={[1.7, 0.1, 0.8]} color="#6b4a52" position={[0, 0.8, 0]} />
        {[-0.75, 0.75].map((x) => <Block key={x} size={[0.08, 0.75, 0.6]} color="#4a3a42" position={[x, 0.4, 0]} />)}
        <Block size={[0.9, 0.55, 0.07]} color="#17171d" position={[0, 1.3, -0.2]} />
        <Block size={[0.8, 0.45, 0.02]} color="#e0708a" glow={0.7} position={[0, 1.3, -0.15]} />
        <Block size={[0.6, 0.04, 0.22]} color="#2a2a31" position={[0, 0.88, 0.15]} />
      </Hotspot>
      <Hotspot {...hot("books")} position={[1.55, 0, -1.5]} height={2.2}>
        <Block size={[0.8, 1.7, 0.4]} color="#5a454e" position={[0, 0.95, 0]} />
        {[0.55, 1.05, 1.55].flatMap((y) =>
          [-0.24, -0.08, 0.08, 0.24].map((x, i) => (
            <Block key={`${x}${y}`} size={[0.11, 0.34, 0.1]} color={["#e0708a", "#f2a7b8", "#78cbd0", "#f4e4b5"][i]} position={[x, y, 0.22]} />
          )),
        )}
      </Hotspot>
      <Hotspot {...hot("drawings")} position={[-1.2, 1.55, -1.7]} height={0.8}>
        <Block size={[0.9, 0.7, 0.06]} color="#2a2228" />
        <Block size={[0.75, 0.55, 0.02]} color="#f6d1df" position={[0, 0, 0.04]} />
        <Ball radius={0.13} color="#e0708a" position={[0.1, 0.05, 0.04]} scale={[1, 1, 0.2]} />
      </Hotspot>
      <Hotspot {...hot("oreo")} position={[-1.1, 0.1, 0.6]} height={1}><Cat patch="#222126" rotation={[0, 0.5, 0]} /></Hotspot>
      <Hotspot {...hot("tais")} position={[0.9, 0.1, 0.9]} height={1}><Cat patch="#a9714b" rotation={[0, -0.6, 0]} /></Hotspot>
    </>
  );
}

export function Dev({ hot }) {
  return (
    <>
      <Hotspot {...hot("github")} height={2.4}>
        {[0, 1, 2].map((i) => (
          <group key={i} position={[0, 0.35 + i * 0.55, 0]} rotation={[0, i * 0.35, 0]}>
            <Block size={[1.1, 0.45, 0.9]} color="#2a2a31" />
            <Block size={[0.7, 0.07, 0.02]} color="#f2a7b8" glow={1} position={[-0.1, 0, 0.46]} />
          </group>
        ))}
      </Hotspot>
      <Sakura position={[-1.5, 0, -0.7]} scale={0.7} />
      <Lantern position={[1.4, 0, 0.8]} />
    </>
  );
}

export function Creative({ hot }) {
  return (
    <>
      <Hotspot {...hot("drawings")} height={2.3}>
        {[-0.45, 0.45].map((x) => <Cylinder key={x} args={[0.04, 0.04, 1.7, 6]} color="#765448" position={[x, 0.8, 0]} rotation={[0, 0, x * 0.3]} />)}
        <Block size={[1.3, 1, 0.08]} color="#fbf7f2" position={[0, 1.25, 0.08]} />
        <Ball radius={0.22} color="#e0708a" position={[-0.2, 1.35, 0.12]} scale={[1, 1, 0.2]} />
        <Ball radius={0.15} color="#78cbd0" position={[0.25, 1.1, 0.12]} scale={[1, 1, 0.2]} />
      </Hotspot>
      {["#e0708a", "#f4e4b5", "#78cbd0"].map((c, i) => (
        <Cylinder key={c} args={[0.14, 0.14, 0.3, 10]} color={c} position={[1 + i * 0.35, 0.15, 0.8 - i * 0.2]} />
      ))}
      <Sakura position={[-1.6, 0, -0.5]} scale={0.8} />
    </>
  );
}

export function Moto({ hot }) {
  return (
    <>
      <Block size={[4.6, 0.04, 1.3]} color="#3a3940" position={[0, 0.02, 0.2]} />
      {[-1.6, -0.5, 0.6, 1.7].map((x) => <Block key={x} size={[0.5, 0.02, 0.08]} color="#f2f2f4" position={[x, 0.05, 0.2]} />)}
      <Hotspot {...hot("motorcycle")} position={[0, 0.05, 0.2]} height={1.8}>
        {[-0.7, 0.7].map((x) => (
          <mesh key={x} position={[x, 0.36, 0]} castShadow>
            <torusGeometry args={[0.28, 0.09, 10, 24]} />
            <meshStandardMaterial color="#17171d" />
          </mesh>
        ))}
        <Block size={[0.9, 0.28, 0.3]} color="#3a3940" position={[0, 0.5, 0]} />
        <Block size={[0.6, 0.28, 0.34]} color="#e0708a" position={[0.18, 0.78, 0]} rotation={[0, 0, 0.12]} />
        <Block size={[0.6, 0.12, 0.3]} color="#17171d" position={[-0.38, 0.75, 0]} />
        <Cylinder args={[0.035, 0.035, 0.75, 8]} color="#bfc0c6" position={[0.6, 0.68, 0]} rotation={[0, 0, 0.4]} />
        <Cylinder args={[0.03, 0.03, 0.55, 8]} color="#17171d" position={[0.45, 1.02, 0]} rotation={[Math.PI / 2, 0, 0]} />
        <Ball radius={0.11} color="#fff1c4" position={[0.6, 0.9, 0]} />
      </Hotspot>
      <Lantern position={[-1.8, 0, -1.2]} />
      <Sakura position={[1.4, 0, -1.4]} scale={0.8} />
    </>
  );
}

export function Research({ hot }) {
  return (
    <>
      <Hotspot {...hot("research")} height={2.2}>
        <Cylinder args={[0.06, 0.14, 1, 8]} color="#77747b" position={[0, 0.5, 0]} />
        <group position={[0, 1.2, 0]} rotation={[0, 0, -0.9]}>
          <Cylinder args={[0.22, 0.17, 1.3, 14]} color="#d9d7de" />
          <Cylinder args={[0.24, 0.24, 0.12, 14]} color="#e0708a" position={[0, 0.65, 0]} />
        </group>
      </Hotspot>
      <Block size={[0.9, 0.6, 0.6]} color="#2a2a31" position={[-1.3, 0.3, -0.6]} />
      <Block size={[0.6, 0.3, 0.02]} color="#78cbd0" glow={0.8} position={[-1.3, 0.35, -0.29]} />
    </>
  );
}

export function Gaming({ hot }) {
  return (
    <>
      <Hotspot {...hot("gaming")} height={2.4}>
        <Block size={[0.9, 1.6, 0.7]} color="#3b2f52" position={[0, 0.8, 0]} />
        <Block size={[0.7, 0.5, 0.02]} color="#78cbd0" glow={0.8} position={[0, 1.2, 0.36]} />
        <Block size={[0.9, 0.12, 0.4]} color="#2a2a31" position={[0, 0.82, 0.48]} />
        <Ball radius={0.08} color="#e0708a" position={[-0.2, 0.95, 0.55]} />
        <Block size={[0.95, 0.3, 0.75]} color="#e0708a" glow={0.4} position={[0, 1.75, 0]} />
      </Hotspot>
      <Lantern position={[1.3, 0, 0.6]} />
      <Sakura position={[-1.5, 0, -0.6]} scale={0.7} />
    </>
  );
}

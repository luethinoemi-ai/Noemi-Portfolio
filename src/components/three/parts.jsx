import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useCursor } from "@react-three/drei";
import { CanvasTexture, SRGBColorSpace } from "three";

/* Beschriftung als Sprite: immer zur Kamera gedreht */
function Label({ text, position }) {
  const { texture, width } = useMemo(() => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const font = "600 44px system-ui, sans-serif";
    ctx.font = font;
    canvas.width = Math.ceil(ctx.measureText(text).width) + 56;
    canvas.height = 80;
    ctx.fillStyle = "rgba(11,11,13,0.85)";
    ctx.strokeStyle = "#e0708a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(2, 2, canvas.width - 4, 76, 38);
    ctx.fill();
    ctx.stroke();
    ctx.font = font;
    ctx.fillStyle = "#f2f2f4";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, canvas.width / 2, 42);
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    return { texture: map, width: canvas.width / 80 };
  }, [text]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[width * 0.55, 0.55, 1]} raycast={() => null} renderOrder={10}>
      <spriteMaterial map={texture} depthTest={false} toneMapped={false} />
    </sprite>
  );
}

export function Block({ size, color, glow = 0, ...props }) {
  return (
    <mesh castShadow receiveShadow {...props}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={glow} roughness={0.85} />
    </mesh>
  );
}

export function Cylinder({ args, color, glow = 0, ...props }) {
  return (
    <mesh castShadow receiveShadow {...props}>
      <cylinderGeometry args={args} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={glow} roughness={0.85} />
    </mesh>
  );
}

export function Ball({ radius, color, detail = 1, ...props }) {
  return (
    <mesh castShadow {...props}>
      <icosahedronGeometry args={[radius, detail]} />
      <meshStandardMaterial color={color} roughness={0.9} flatShading />
    </mesh>
  );
}

/* Anklickbares Objekt mit Hover-Effekt und Beschriftung */
export function Hotspot({ id, label, onSelect, height = 1.4, children, ...props }) {
  const [hover, setHover] = useState(false);
  const ref = useRef();
  useCursor(hover);
  useFrame((_, delta) => {
    const s = ref.current.scale.x;
    ref.current.scale.setScalar(s + ((hover ? 1.12 : 1) - s) * Math.min(delta * 10, 1));
  });
  return (
    <group {...props}>
      <group
        ref={ref}
        onClick={(e) => { e.stopPropagation(); onSelect(id); }}
        onPointerOver={(e) => { e.stopPropagation(); setHover(true); }}
        onPointerOut={() => setHover(false)}
      >
        {children}
      </group>
      {hover && <Label text={label} position={[0, height, 0]} />}
    </group>
  );
}

export function Island({ position, radius = 3, phase = 0, animate, label, children }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (animate) ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.5 + phase) * 0.18;
  });
  return (
    <group ref={ref} position={position}>
      <Cylinder args={[radius, radius * 0.92, 0.4, 11]} color="#7fa46c" position={[0, -0.2, 0]} />
      <Cylinder args={[radius * 0.9, radius * 0.5, 1.1, 9]} color="#7a5f55" position={[0, -0.95, 0]} />
      <mesh position={[0, -2.45, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[radius * 0.5, 1.9, 7]} />
        <meshStandardMaterial color="#5a4a47" flatShading />
      </mesh>
      {children}
      <Label text={label} position={[0, -1.6, radius]} />
    </group>
  );
}

export function Sakura(props) {
  const crown = [[0, 2, 0], [-0.5, 1.7, 0.1], [0.5, 1.75, -0.1], [0.1, 1.7, 0.45], [-0.1, 1.75, -0.45]];
  return (
    <group {...props}>
      <Cylinder args={[0.1, 0.2, 1.6, 7]} color="#765448" position={[0, 0.8, 0]} />
      {crown.map((p, i) => (
        <Ball key={i} radius={0.55} position={p} color={i % 2 ? "#f6d1df" : "#e7a9c1"} />
      ))}
    </group>
  );
}

export function Torii(props) {
  return (
    <group {...props}>
      {[-0.7, 0.7].map((x) => (
        <Cylinder key={x} args={[0.08, 0.1, 1.9, 8]} color="#b94c52" position={[x, 0.95, 0]} />
      ))}
      <Block size={[2.1, 0.16, 0.28]} color="#b94c52" position={[0, 1.92, 0]} />
      <Block size={[2.2, 0.08, 0.32]} color="#2a2228" position={[0, 2.04, 0]} />
      <Block size={[1.6, 0.11, 0.16]} color="#b94c52" position={[0, 1.55, 0]} />
    </group>
  );
}

export function Lantern(props) {
  return (
    <group {...props}>
      <Cylinder args={[0.07, 0.1, 0.6, 6]} color="#8c8990" position={[0, 0.3, 0]} />
      <Block size={[0.24, 0.22, 0.24]} color="#ffd9a0" glow={0.9} position={[0, 0.7, 0]} />
      <mesh position={[0, 0.93, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.28, 0.22, 4]} />
        <meshStandardMaterial color="#77747b" />
      </mesh>
    </group>
  );
}

export function Cat({ patch, ...props }) {
  return (
    <group {...props}>
      <Ball radius={0.22} detail={2} color="#f4f1ec" position={[0, 0.2, 0]} scale={[1, 0.95, 1.2]} />
      <Ball radius={0.16} detail={2} color="#f4f1ec" position={[0, 0.48, 0.16]} />
      <Ball radius={0.1} color={patch} position={[-0.09, 0.3, -0.12]} />
      <Ball radius={0.07} color={patch} position={[0.08, 0.55, 0.14]} />
      {[-0.08, 0.08].map((x) => (
        <mesh key={x} position={[x, 0.65, 0.16]}>
          <coneGeometry args={[0.055, 0.12, 4]} />
          <meshStandardMaterial color={patch} />
        </mesh>
      ))}
      <Cylinder args={[0.035, 0.035, 0.4, 6]} color={patch} position={[0, 0.3, -0.34]} rotation={[-0.7, 0, 0]} />
    </group>
  );
}

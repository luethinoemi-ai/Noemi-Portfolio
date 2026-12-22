import { useRef } from "react";
import { useFrame, extend } from "@react-three/fiber";
import { shaderMaterial } from "@react-three/drei";
import * as THREE from "three";

const WaterfallMaterial = shaderMaterial(
  {
    uTime: 0,
    uColorA: new THREE.Color("#45b9d1"),
    uColorB: new THREE.Color("#d4f8ff"),
  },

  // Vertex shader
  `
    varying vec2 vUv;

    uniform float uTime;

    void main() {
      vUv = uv;

      vec3 pos = position;

      float wave =
        sin(pos.y * 8.0 + uTime * 2.5) * 0.035;

      pos.x += wave;

      gl_Position =
        projectionMatrix *
        modelViewMatrix *
        vec4(pos, 1.0);
    }
  `,

  // Fragment shader
  `
    uniform float uTime;
    uniform vec3 uColorA;
    uniform vec3 uColorB;

    varying vec2 vUv;

    void main() {
      vec2 uv = vUv;

      float flow = uv.y * 12.0 + uTime * 2.8;

      float wave1 =
        sin(flow + sin(uv.x * 14.0)) * 0.5 + 0.5;

      float wave2 =
        sin(flow * 1.7 - uv.x * 20.0) * 0.5 + 0.5;

      float details =
        sin(uv.x * 35.0 + uTime * 1.5) *
        sin(flow * 2.0);

      float pattern =
        wave1 * 0.5 +
        wave2 * 0.3 +
        details * 0.2;

      vec3 color = mix(
        uColorA,
        uColorB,
        clamp(pattern, 0.0, 1.0)
      );

      float edge =
        smoothstep(0.0, 0.12, uv.x) *
        smoothstep(0.0, 0.12, 1.0 - uv.x);

      float alpha =
        (0.55 + pattern * 0.35) * edge;

      gl_FragColor = vec4(color, alpha);
    }
  `
);

extend({ WaterfallMaterial });

export default function Waterfall({
  position = [0, 0, 0],
  width = 1.2,
  height = 5,
}) {
  const materialRef = useRef(null);

  useFrame((state) => {
    if (!materialRef.current) return;

    materialRef.current.uTime =
      state.clock.elapsedTime;
  });

  return (
    <group position={position}>
      <mesh>
        <planeGeometry args={[width, height, 32, 64]} />

        <waterfallMaterial
          ref={materialRef}
          transparent
          side={THREE.DoubleSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
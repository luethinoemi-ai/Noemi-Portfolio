import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  uniform float uTime;
  uniform float uFlowSpeed;
  uniform float uWaveStrength;

  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;

    vec3 pos = position;

    float wave1 =
      sin(pos.y * 5.0 + uTime * uFlowSpeed * 2.0 + pos.x * 3.0);

    float wave2 =
      sin(pos.y * 9.0 - uTime * uFlowSpeed * 1.4 + pos.x * 7.0);

    float wave =
      wave1 * 0.65 +
      wave2 * 0.35;

    pos.z += wave * uWaveStrength;

    vWave = wave;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec3 uDeepColor;
  uniform vec3 uLightColor;
  uniform float uOpacity;
  uniform float uFlowSpeed;

  varying vec2 vUv;
  varying float vWave;

  float hash(vec2 p) {
    return fract(
      sin(dot(p, vec2(127.1, 311.7))) *
      43758.5453
    );
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));

    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(a, b, u.x),
      mix(c, d, u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;

    float flow = uTime * uFlowSpeed;

    vec2 movingUv = vec2(
      uv.x * 5.0,
      uv.y * 9.0 + flow
    );

    float n1 = noise(movingUv);
    float n2 = noise(movingUv * 1.8 + vec2(4.3, 2.1));

    float pattern =
      n1 * 0.7 +
      n2 * 0.3;

    float waveHighlight =
      smoothstep(0.45, 0.85, pattern);

    vec3 color = mix(
      uDeepColor,
      uLightColor,
      waveHighlight
    );

    float edge =
      smoothstep(0.0, 0.12, uv.x) *
      smoothstep(0.0, 0.12, 1.0 - uv.x);

    float bottomFade =
      smoothstep(0.0, 0.15, uv.y);

    float alpha =
      uOpacity *
      edge *
      bottomFade *
      (0.65 + pattern * 0.35);

    gl_FragColor = vec4(color, alpha);
  }
`;

function createWaterfallGeometry(width, height) {
  const geometry = new THREE.PlaneGeometry(
    width,
    height,
    32,
    80
  );

  const positions = geometry.attributes.position;

  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);

    const normalizedY =
      (y + height / 2) / height;

    const curve =
      Math.pow(1 - normalizedY, 2) * 0.35;

    const horizontalCurve =
      Math.sin((x / width) * Math.PI) * 0.08;

    positions.setZ(
      i,
      curve + horizontalCurve
    );
  }

  geometry.computeVertexNormals();

  return geometry;
}

function WaterStream({
  width,
  height,
  offset,
  speed,
  opacity,
  colorA,
  colorB,
}) {
  const shaderRef = useRef(null);

  const geometry = useMemo(
    () => createWaterfallGeometry(width, height),
    [width, height]
  );

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uFlowSpeed: { value: speed },
          uWaveStrength: { value: 0.035 },
          uDeepColor: {
            value: new THREE.Color(colorA),
          },
          uLightColor: {
            value: new THREE.Color(colorB),
          },
          uOpacity: { value: opacity },
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    [speed, opacity, colorA, colorB]
  );

  useFrame((state) => {
    const shader = shaderRef.current;

    if (!shader) return;

    shader.uniforms.uTime.value =
      state.clock.elapsedTime;
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return (
    <mesh
      geometry={geometry}
      position={offset}
    >
      <primitive
        object={material}
        attach="material"
        ref={shaderRef}
      />
    </mesh>
  );
}

export default function Waterfall({
  position = [0, 0, 0],
  width = 1.3,
  height = 4.5,
  colorA = "#2b91a8",
  colorB = "#c7f5ff",
}) {
  return (
    <group position={position}>
      <WaterStream
        width={width}
        height={height}
        offset={[0, 0, 0]}
        speed={0.75}
        opacity={0.8}
        colorA={colorA}
        colorB={colorB}
      />

      <WaterStream
        width={width * 0.75}
        height={height * 0.98}
        offset={[0.05, -0.05, 0.04]}
        speed={1.1}
        opacity={0.45}
        colorA="#62c8dc"
        colorB="#ffffff"
      />

      <WaterStream
        width={width * 0.45}
        height={height * 0.95}
        offset={[-0.1, -0.1, 0.08]}
        speed={1.35}
        opacity={0.3}
        colorA="#a4e9f4"
        colorB="#ffffff"
      />
    </group>
  );
}
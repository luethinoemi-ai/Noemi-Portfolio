import * as THREE from "three";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";

export const WaterMaterial = shaderMaterial(
  {
    uTime: 0,
    uDeepColor: new THREE.Color("#246f83"),
    uShallowColor: new THREE.Color("#7bd7df"),
    uHighlightColor: new THREE.Color("#e8fbff"),
    uPinkColor: new THREE.Color("#e9a9c2"),
    uWaveStrength: 0.08,
    uWaveSpeed: 0.7,
    uOpacity: 0.94,
  },



  `
    uniform float uTime;
    uniform float uWaveStrength;
    uniform float uWaveSpeed;

    varying vec2 vUv;
    varying vec3 vWorldPosition;
    varying float vWave;

    void main() {
      vUv = uv;

      vec3 pos = position;

      float wave1 =
        sin(pos.x * 5.0 + uTime * uWaveSpeed * 2.0) *
        cos(pos.y * 4.0 + uTime * uWaveSpeed);

      float wave2 =
        sin(pos.x * 9.0 - uTime * uWaveSpeed * 1.4) *
        cos(pos.y * 7.0 + uTime * uWaveSpeed * 1.8);

      float wave =
        wave1 * 0.7 +
        wave2 * 0.3;

      pos.z += wave * uWaveStrength;

      vWave = wave;

      vec4 worldPosition =
        modelMatrix * vec4(pos, 1.0);

      vWorldPosition = worldPosition.xyz;

      gl_Position =
        projectionMatrix *
        viewMatrix *
        worldPosition;
    }
  `,


  `
    uniform float uTime;

    uniform vec3 uDeepColor;
    uniform vec3 uShallowColor;
    uniform vec3 uHighlightColor;
    uniform vec3 uPinkColor;

    uniform float uOpacity;

    varying vec2 vUv;
    varying vec3 vWorldPosition;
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

      float time = uTime * 0.15;

      float n1 = noise(uv * 8.0 + vec2(time, -time));
      float n2 = noise(uv * 18.0 - vec2(time * 0.7, time));

      float waterPattern =
        n1 * 0.65 +
        n2 * 0.35;

      float colorMix =
        smoothstep(0.2, 0.85, waterPattern);

      vec3 color = mix(
        uDeepColor,
        uShallowColor,
        colorMix
      );

      float waveHighlight =
        smoothstep(0.55, 0.95, vWave * 0.5 + 0.5);

      color = mix(
        color,
        uHighlightColor,
        waveHighlight * 0.25
      );

      float sparkle =
        smoothstep(0.82, 0.96, n2);

      color += uHighlightColor * sparkle * 0.15;

      float pinkReflection =
        smoothstep(
          0.65,
          0.95,
          noise(uv * 5.0 + vec2(time * 0.3))
        );

      color = mix(
        color,
        uPinkColor,
        pinkReflection * 0.08
      );

      gl_FragColor = vec4(color, uOpacity);
    }
  `
);

extend({ WaterMaterial });

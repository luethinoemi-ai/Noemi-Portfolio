import * as THREE from "three";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";

const TerrainMaterial = shaderMaterial(
  {
    uGrassColor: new THREE.Color("#789b69"),
    uRockColor: new THREE.Color("#625b63"),
    uEarthColor: new THREE.Color("#806c5d"),
    uLightColor: new THREE.Color("#a8bd92"),
  },

  
  `
    varying vec3 vPosition;
    varying vec3 vNormal;

    void main() {
      vPosition = position;
      vNormal = normalize(normalMatrix * normal);

      gl_Position =
        projectionMatrix *
        modelViewMatrix *
        vec4(position, 1.0);
    }
  `,

  `
    uniform vec3 uGrassColor;
    uniform vec3 uRockColor;
    uniform vec3 uEarthColor;
    uniform vec3 uLightColor;

    varying vec3 vPosition;
    varying vec3 vNormal;

    float noise(vec3 p) {
      return sin(p.x * 4.1) *
             sin(p.y * 3.7) *
             sin(p.z * 4.3);
    }

    void main() {
      float height = vPosition.y;

      float variation = noise(vPosition) * 0.12;

      vec3 color = uRockColor;

      float earthBlend =
        smoothstep(-1.5, -0.2, height);

      color = mix(
        uRockColor,
        uEarthColor,
        earthBlend * 0.6
      );

      float grassBlend =
        smoothstep(-0.15, 0.18, height);

      color = mix(
        color,
        uGrassColor,
        grassBlend
      );

      color += variation;

      float lighting =
        dot(
          normalize(vNormal),
          normalize(vec3(0.4, 1.0, 0.5))
        );

      lighting = lighting * 0.35 + 0.65;

      color *= lighting;

      gl_FragColor = vec4(color, 1.0);
    }
  `
);

extend({ TerrainMaterial });

export default TerrainMaterial;
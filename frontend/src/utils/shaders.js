// Custom GLSL Shaders for React Three Fiber / Three.js

export const RuneRingShader = {
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: [0.0, 1.0, 0.615] }, // #00FF9D
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vPosition;
    void main() {
      vUv = uv;
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColor;
    varying vec2 vUv;
    varying vec3 vPosition;

    void main() {
      float dist = length(vUv - vec2(0.5));
      float ring = smoothstep(0.48, 0.5, dist) - smoothstep(0.5, 0.52, dist);
      
      float pulse = 0.5 + 0.5 * sin(uTime * 3.0 + dist * 20.0);
      float glow = ring * pulse * 2.5;

      vec3 finalColor = mix(uColor, vec3(1.0, 1.0, 1.0), ring * 0.4);
      gl_FragColor = vec4(finalColor, glow);
    }
  `
};

export const GlobeAtmosphereShader = {
  uniforms: {
    uColor: { value: [0.22, 0.74, 0.97] }, // Celestial Azure
  },
  vertexShader: `
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uColor;
    varying vec3 vNormal;
    void main() {
      float intensity = pow(0.6 - dot(vNormal, vec3(0, 0, 1.0)), 2.5);
      gl_FragColor = vec4(uColor, intensity * 0.8);
    }
  `
};

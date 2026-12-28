import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, extend, useThree } from '@react-three/fiber';
import { shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Fix for R3F types
declare global {
  namespace JSX {
    interface IntrinsicElements {
      cardShaderMaterial: any;
    }
  }
}

declare module '@react-three/fiber' {
  interface ThreeElements {
    cardShaderMaterial: any;
  }
}

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  #ifdef GL_ES
    precision lowp float;
  #endif
  uniform float iTime;
  uniform vec3 color1;
  uniform vec3 color2;
  uniform float iAspect;
  varying vec2 vUv;

  // Simple noise function
  float hash(float n) { return fract(sin(n) * 43758.5453); }
  float noise(vec3 x) {
      vec3 p = floor(x);
      vec3 f = fract(x);
      f = f * f * (3.0 - 2.0 * f);
      float n = p.x + p.y * 57.0 + 113.0 * p.z;
      return mix(mix(mix(hash(n + 0.0), hash(n + 1.0), f.x),
                     mix(hash(n + 57.0), hash(n + 58.0), f.x), f.y),
                 mix(mix(hash(n + 113.0), hash(n + 114.0), f.x),
                     mix(hash(n + 170.0), hash(n + 171.0), f.x), f.y), f.z);
  }

  // Liquid metal effect
  void main() {
    // Correct aspect ratio for uniform noise scale
    vec2 p = vUv * 2.0 - 1.0;
    p.x *= iAspect;
    
    float time = iTime * 0.5;
    
    // Domain warping
    float q = noise(vec3(p * 2.0, time));
    vec2 r = vec2(
        noise(vec3(p * 3.0 + q + vec2(1.2, 3.4), time)),
        noise(vec3(p * 3.0 + q + vec2(5.2, 1.3), time))
    );
    
    float f = noise(vec3(p * 4.0 + r, time));
    
    // Mix colors based on noise
    vec3 col = mix(color1, color2, clamp(f * f * 4.0, 0.0, 1.0));
    
    // Add metallic shine
    float shine = max(0.0, 1.0 - length(p - vec2(0.0, 0.0)) * 1.5); // Center highlight? No, dynamic
    // Dynamic highlight
    float highlight = smoothstep(0.4, 0.6, noise(vec3(p * 10.0, time * 2.0)));
    col += vec3(0.05) * highlight;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const CardShaderMaterial = shaderMaterial(
  { 
    iTime: 0, 
    iAspect: 1,
    color1: new THREE.Color('#000000'),
    color2: new THREE.Color('#ffffff')
  },
  vertexShader,
  fragmentShader
);

extend({ CardShaderMaterial });

function ShaderPlane({ colorTheme }: { colorTheme: any }) {
  const materialRef = useRef<any>(null!);
  // Get the precise dimensions of the viewport in 3D units to scale the plane exactly
  const { viewport } = useThree();
  const aspect = viewport.width / viewport.height;

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.iTime = state.clock.elapsedTime;
      materialRef.current.iAspect = aspect;
    }
  });

  // Convert hex strings to THREE.Color
  const c1 = useMemo(() => new THREE.Color(colorTheme.gradientFrom).lerp(new THREE.Color('#000000'), 0.2), [colorTheme.gradientFrom]);
  const c2 = useMemo(() => new THREE.Color(colorTheme.accent).lerp(new THREE.Color('#000000'), 0.5), [colorTheme.accent]);

  return (
    <mesh 
      scale={[viewport.width, viewport.height, 1]} 
      position={[0, 0, 0]}
      frustumCulled={false}
    >
      <planeGeometry args={[1, 1]} />
      <cardShaderMaterial 
        ref={materialRef} 
        color1={c1}
        color2={c2}
      />
    </mesh>
  );
}

export const CardSurface = ({ colorTheme }: { colorTheme: any }) => {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ShaderPlane colorTheme={colorTheme} />
      </Canvas>
    </div>
  );
};

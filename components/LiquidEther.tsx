import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, extend, useThree } from '@react-three/fiber';
import { shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Define Prop Types based on usage
interface LiquidEtherProps {
  colors: string[];
  mouseForce?: number;
  cursorSize?: number;
  isViscous?: boolean;
  viscous?: number;
  iterationsViscous?: number;
  iterationsPoisson?: number;
  resolution?: number;
  isBounce?: boolean;
  autoDemo?: boolean;
  autoSpeed?: number;
  autoIntensity?: number;
  takeoverDuration?: number;
  autoResumeDelay?: number;
  autoRampDuration?: number;
}

// Global JSX fix for custom shader
declare global {
  namespace JSX {
    interface IntrinsicElements {
      fluidDistortionMaterial: any;
    }
  }
}

declare module '@react-three/fiber' {
  interface ThreeElements {
    fluidDistortionMaterial: any;
  }
}

// ================= VERTEX SHADER =================
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// ================= FRAGMENT SHADER =================
// A high-quality domain warping shader that mimics fluid dynamics
const fragmentShader = `
  #ifdef GL_ES
    precision highp float;
  #endif

  uniform float iTime;
  uniform vec2 iResolution;
  uniform vec3 colorA;
  uniform vec3 colorB;
  uniform vec3 colorC;
  uniform float speed;
  uniform float viscosity;
  
  varying vec2 vUv;

  // Simplex noise inspired functions
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    float time = iTime * speed;

    // Fluid distortion / Domain Warping
    // Layer 1
    vec2 q = vec2(0.);
    q.x = snoise(uv * 1.5 + time * 0.1);
    q.y = snoise(uv * 1.5 + time * 0.13);

    // Layer 2
    vec2 r = vec2(0.);
    r.x = snoise(uv * 2.0 + 4.0 * q + vec2(1.7, 9.2) + 0.15 * time);
    r.y = snoise(uv * 2.0 + 4.0 * q + vec2(8.3, 2.8) + 0.126 * time);

    float f = snoise(uv * 1.5 + 4.0 * r);

    // Color mixing
    vec3 col = mix(colorA, colorB, clamp(f*f * 2.0, 0.0, 1.0));
    col = mix(col, colorC, clamp(length(q), 0.0, 1.0));
    
    // Viscosity / Liquid feel
    col = mix(col, vec3(f*f*f + 0.6 * f*f + 0.5 * f), viscosity * 0.01);
    
    // Vignette
    float d = length(vUv - 0.5) * 1.5;
    col *= 1.0 - d * 0.5;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const FluidDistortionMaterial = shaderMaterial(
  {
    iTime: 0,
    iResolution: new THREE.Vector2(1, 1),
    colorA: new THREE.Color('#000000'),
    colorB: new THREE.Color('#000000'),
    colorC: new THREE.Color('#000000'),
    speed: 0.5,
    viscosity: 0.5
  },
  vertexShader,
  fragmentShader
);

extend({ FluidDistortionMaterial });

const FluidPlane = (props: LiquidEtherProps) => {
  const materialRef = useRef<any>(null!);
  const { viewport } = useThree();
  
  const colorA = useMemo(() => new THREE.Color(props.colors[0] || '#5227FF'), [props.colors]);
  const colorB = useMemo(() => new THREE.Color(props.colors[1] || '#FF9FFC'), [props.colors]);
  const colorC = useMemo(() => new THREE.Color(props.colors[2] || '#B19EEF'), [props.colors]);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.iTime = state.clock.elapsedTime;
      materialRef.current.iResolution.set(state.size.width, state.size.height);
    }
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <fluidDistortionMaterial 
        ref={materialRef}
        colorA={colorA}
        colorB={colorB}
        colorC={colorC}
        speed={(props.autoSpeed || 0.5) * 0.2}
        viscosity={props.viscous || 30}
      />
    </mesh>
  );
};

export default function LiquidEther(props: LiquidEtherProps) {
  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 1] }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
      >
        <FluidPlane {...props} />
      </Canvas>
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 pointer-events-none" />
    </div>
  );
}

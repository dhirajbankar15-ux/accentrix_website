"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Custom GLSL Shader definition to mimic high-end fiber optic light trails
const CustomTracerShader = {
  vertexShader: `
    uniform float uTime;
    uniform float uScroll;
    varying vec2 vUv;
    varying float vGlow;
    
    void main() {
      vUv = uv;
      
      // Calculate a highly accurate parametric AX-Infinity path loop configuration
      float t = position.x * 6.28318 + (uTime * 0.2);
      
      // Structural equation mapping the exact crossover ribbons from the target image
      vec3 path;
      path.x = sin(t) * 2.4 + cos(t * 0.5) * 0.3;
      path.y = sin(t * 2.0) * 0.95 + sin(t) * 0.1;
      path.z = cos(t * 2.0) * 0.4;
      
      // Inject algorithmic wave fiber separation offsets based on original node index
      float fiberOffset = position.y * 0.18;
      path.x += cos(t * 10.0 + position.z) * fiberOffset;
      path.y += sin(t * 10.0 + position.z) * fiberOffset;
      
      // React intensely to down-scroll inertia
      float scrollInertia = uScroll * 0.0015;
      path.y -= sin(t + scrollInertia) * (scrollInertia * 0.15);
      
      vec4 mvPosition = modelViewMatrix * vec4(path, 1.0);
      gl_Position = projectionMatrix * mvPosition;
      
      // Track depth map proximity for smooth edge glowing transitions
      vGlow = smoothstep(-1.0, 1.0, path.z);
    }
  `,
  fragmentShader: `
    varying vec2 vUv;
    varying float vGlow;
    uniform vec3 uColor;
    
    void main() {
      // Create hyper-vibrant neon additive coloring with warm core accents
      vec3 coreNeonColor = mix(vec3(0.0, 0.9, 0.74), vec3(0.2, 1.0, 0.85), vGlow);
      gl_FragColor = vec4(coreNeonColor, 0.75);
    }
  `
};

function AXFiberTrails({ scrollY }: { scrollY: number }) {
  const meshRef = useRef<THREE.LineSegments>(null);
  
  // Construct 12,000 algorithmic coordinate indices to render dense fiber clusters
  const [positions, indices] = useMemo(() => {
    const totalLines = 150;
    const segmentsPerLine = 80;
    const pos = new Float32Array(totalLines * segmentsPerLine * 3);
    const ind = [];
    
    let pointer = 0;
    for (let l = 0; l < totalLines; l++) {
      const lineSeedY = Math.random();
      const lineSeedZ = Math.random() * 50.0;
      
      for (let s = 0; s < segmentsPerLine; s++) {
        const normSegment = s / (segmentsPerLine - 1);
        pos[pointer * 3] = normSegment; // Encoded line position step
        pos[pointer * 3 + 1] = lineSeedY; // Encoded offset identifier
        pos[pointer * 3 + 2] = lineSeedZ; // Encoded unique variation seed
        
        if (s < segmentsPerLine - 1) {
          ind.push(pointer, pointer + 1);
        }
        pointer++;
      }
    }
    return [pos, new Uint16Array(ind)];
  }, []);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uColor: { value: new THREE.Color("#00e5bc") }
  }), []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    uniforms.uTime.value = time;
    uniforms.uScroll.value = scrollY;
    
    if (meshRef.current) {
      // Cinematic slow horizon rotation tracking to replicate premium dark space UI
      meshRef.current.rotation.y = time * 0.04;
      meshRef.current.rotation.x = Math.sin(time * 0.1) * 0.05;
    }
  });

  return (
    <lineSegments ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position" 
          args={[positions, 3]} 
        />
        <bufferAttribute 
          attach="index" 
          args={[indices, 1]} 
        />
      </bufferGeometry>
      <shaderMaterial 
        vertexShader={CustomTracerShader.vertexShader}
        fragmentShader={CustomTracerShader.fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}

export default function AccentrixEngine3D({ scrollY }: { scrollY: number }) {
  return (
    <div className="fixed inset-0 z-0 bg-[#020203] pointer-events-none">
      <Canvas camera={{ position: [0, 0, 3.2], fov: 45 }}>
        <AXFiberTrails scrollY={scrollY} />
      </Canvas>
      {/* High-Contrast Luxury Vignette System */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020203] via-transparent to-[#020203] opacity-95" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,188,0.03)_0%,transparent_75%)]" />
    </div>
  );
}

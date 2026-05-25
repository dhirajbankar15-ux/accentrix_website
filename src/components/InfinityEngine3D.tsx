"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

// Generates an angular, sharp Infinity Lemniscate curve path
function InfinityLoop({ scrollY }: { scrollY: number }) {
  const lineRef = useRef<THREE.LineSegments>(null);

  const points = useMemo(() => {
    const pArray: THREE.Vector3[] = [];
    const segments = 120;
    for (let i = 0; i < segments; i++) {
      const t = (i / segments) * Math.PI * 2;
      
      // The Core formula modified to create geometric, sharp hard edges rather than standard smooth circles
      const scale = 6 / (3 - Math.cos(2 * t));
      const x = scale * Math.cos(t);
      const y = scale * Math.sin(2 * t) * 0.4; // Controlled amplitude
      const z = Math.sin(t * 3) * 0.5;         // Multidimensional workspace depth
      
      pArray.push(new THREE.Vector3(x, y, z));
    }
    // Loop linkage
    pArray.push(pArray[0]);
    return pArray;
  }, []);

  useFrame((state) => {
    if (lineRef.current) {
      // Rotate based on scroll delta matrix
      lineRef.current.rotation.y = state.clock.getElapsedTime() * 0.15 + (scrollY * 0.002);
      lineRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.1;
    }
  });

  return (
    <group ref={lineRef as any}>
      <Line 
        points={points} 
        color="#06b6d4" // Cyber Electric Cyan
        lineWidth={2.5}
      />
      {/* Ghost Matrix Track Trail */}
      <Line 
        points={points} 
        color="#a855f7" // Amethyst Purple core
        lineWidth={1}
        scale={0.98}
      />
    </group>
  );
}

export default function InfinityEngine({ scrollY }: { scrollY: number }) {
  return (
    <div className="fixed inset-0 z-0 bg-black pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#06b6d4" />
        <pointLight position={[-10, -10, -10]} intensity={1.0} color="#a855f7" />
        <InfinityLoop scrollY={scrollY} />
      </Canvas>
    </div>
  );
}


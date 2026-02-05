import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ValentineDay } from '../experience/valentineWeek';

interface DayEffectsProps {
  selectedDay: ValentineDay;
}

function RosePetals() {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const count = 100;
    const positions = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = Math.random() * 20 - 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    
    return positions;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.001;
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] -= 0.01;
        if (positions[i + 1] < -10) {
          positions[i + 1] = 10;
        }
      }
      
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
          args={[particles, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.1} color="#ffb6c1" transparent opacity={0.6} />
    </points>
  );
}

function HeartPulse() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -2]}>
      <ringGeometry args={[2, 2.2, 32]} />
      <meshBasicMaterial color="#ff1493" transparent opacity={0.3} />
    </mesh>
  );
}

export function DayEffects({ selectedDay }: DayEffectsProps) {
  if (selectedDay === 'Rose Day') {
    return <RosePetals />;
  }
  
  if (selectedDay === 'Propose Day') {
    return <HeartPulse />;
  }
  
  return null;
}

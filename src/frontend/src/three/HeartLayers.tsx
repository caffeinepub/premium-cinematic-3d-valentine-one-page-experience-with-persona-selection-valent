import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

interface HeartLayersProps {
  customName?: string;
}

function HeartShape({ position, scale, color, rotationSpeed }: any) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
        roughness={0.4}
        metalness={0.6}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

export function HeartLayers({ customName }: HeartLayersProps) {
  return (
    <group>
      {/* Background layer */}
      <HeartShape position={[-4, 2, -5]} scale={0.8} color="#ff69b4" rotationSpeed={0.002} />
      <HeartShape position={[5, -2, -6]} scale={0.6} color="#ffb6c1" rotationSpeed={0.003} />
      
      {/* Mid layer */}
      <HeartShape position={[-3, -1, -2]} scale={1} color="#ff1493" rotationSpeed={0.004} />
      <HeartShape position={[4, 1, -3]} scale={0.9} color="#ffc0cb" rotationSpeed={0.003} />
      
      {/* Foreground - main heart */}
      <HeartShape position={[0, 0, 0]} scale={1.5} color="#ff69b4" rotationSpeed={0.005} />
      
      {/* Custom name text */}
      {customName && (
        <Text
          position={[0, 0, 1.6]}
          fontSize={0.3}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#ff1493"
        >
          {customName}
        </Text>
      )}
    </group>
  );
}

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { ReactElement } from 'react';

interface HeroSectionProps {
  onEnterExperience: () => void;
}

function HeroHeart() {
  return (
    <mesh rotation={[0, 0, 0]}>
      <sphereGeometry args={[1.5, 32, 32]} />
      <meshStandardMaterial
        color="#ec4899"
        emissive="#be185d"
        emissiveIntensity={0.6}
        roughness={0.3}
        metalness={0.8}
      />
    </mesh>
  );
}

function Particles() {
  const particleCount = 50;
  const particles: ReactElement[] = [];

  for (let i = 0; i < particleCount; i++) {
    const x = (Math.random() - 0.5) * 20;
    const y = (Math.random() - 0.5) * 20;
    const z = (Math.random() - 0.5) * 20;
    
    particles.push(
      <mesh key={i} position={[x, y, z]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshBasicMaterial color="#f9a8d4" opacity={0.6} transparent />
      </mesh>
    );
  }

  return <group>{particles}</group>;
}

export function HeroSection({ onEnterExperience }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#ec4899" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#f9a8d4" />
          <HeroHeart />
          <Particles />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Gradient Overlay - adjusted for dark theme */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-purple-900/20 to-purple-950/40 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-scale">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight drop-shadow-2xl">
            Someone made this just for you ❤️
          </h1>

          <div className="pt-8">
            <Button
              size="lg"
              onClick={onEnterExperience}
              className="btn-3d bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-12 py-8 text-xl rounded-full shadow-xl group relative overflow-hidden border-0"
            >
              <span className="relative z-10 flex items-center gap-3">
                <Sparkles className="w-6 h-6" />
                Enter the Experience
              </span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

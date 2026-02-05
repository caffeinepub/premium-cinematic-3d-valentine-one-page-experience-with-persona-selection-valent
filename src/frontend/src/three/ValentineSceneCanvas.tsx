import { Canvas } from '@react-three/fiber';
import { HeartLayers } from './HeartLayers';
import { DayEffects } from './DayEffects';
import { CelebrationEffects } from './CelebrationEffects';
import type { ValentineDay } from '../experience/valentineWeek';

interface ValentineSceneCanvasProps {
  celebrationActive: boolean;
  selectedDay: ValentineDay;
  customName?: string;
}

export function ValentineSceneCanvas({ celebrationActive, selectedDay, customName }: ValentineSceneCanvasProps) {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#ff69b4" />
        <pointLight position={[-10, -10, -10]} intensity={0.4} color="#ffb6c1" />
        <pointLight position={[0, 10, -10]} intensity={0.5} color="#ffc0cb" />
        
        <HeartLayers customName={customName} />
        <DayEffects selectedDay={selectedDay} />
        {celebrationActive && <CelebrationEffects />}
      </Canvas>
    </div>
  );
}

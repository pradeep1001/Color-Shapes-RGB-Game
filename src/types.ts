export type ShapeType = 'triangle' | 'circle' | 'square';

export interface ShapeConfig {
  type: ShapeType;
  name: string;
  colorName: string;
  rgb: { r: number; g: number; b: number };
  colorClass: string;
  borderColorClass: string;
  glowClass: string;
  bgLightClass: string;
  soundLabel: string;
  funnyFact: string;
  kawaiiFace: {
    eyes: string;
    mouth: string;
    blush: boolean;
  };
}

export interface Riddle {
  id: string;
  question: string;
  hint: string;
  voicePrompt: string;
  targetShape: ShapeType;
  type: 'color' | 'shape' | 'rgb_match';
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  shape: 'star' | 'circle' | 'diamond';
  rotation: number;
  spin: number;
  opacity: number;
}

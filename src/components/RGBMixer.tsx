import React, { startTransition } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface RGBMixerProps {
  r: number;
  g: number;
  b: number;
  onChange: (color: { r: number; g: number; b: number }) => void;
  lastSelectedShape: string | null;
}

// Simple color word matcher for children
function getNameOfColor(r: number, g: number, b: number): string {
  if (r === 255 && g === 0 && b === 0) return '❤️ Sparkly Red!';
  if (r === 0 && g === 255 && b === 0) return '💚 Forest Green!';
  if (r === 0 && g === 0 && b === 255) return '💙 Cosmic Blue!';
  if (r === 0 && g === 0 && b === 0) return '🖤 Quiet Black!';
  if (r === 255 && g === 255 && b === 255) return '🤍 Shining White!';
  
  if (r > 200 && g > 200 && b < 50) return '💛 Sunny Yellow!';
  if (r > 200 && g < 50 && b > 200) return '🦄 Bubblegum Purple!';
  if (r < 50 && g > 200 && b > 200) return '🐳 Ocean Cyan!';
  if (r > 200 && g > 100 && g < 180 && b < 50) return '🍊 Sweet Orange!';
  if (r > 120 && r < 200 && g > 180 && b > 200) return '🍧 Cool Lavender!';
  if (r > 180 && g > 100 && g < 160 && b > 100 && b < 160) return '🌸 Cotton Candy Pink!';
  
  // High value check
  if (r > g && r > b) return '🍎 Warm Red-ish!';
  if (g > r && g > b) return '🌳 Happy Green-ish!';
  if (b > r && b > g) return '🐠 Deep Blue-ish!';
  
  return '🌈 Magic Fairy Mix!';
}

export default function RGBMixer({
  r,
  g,
  b,
  onChange,
  lastSelectedShape,
}: RGBMixerProps) {
  const mixColor = `rgb(${r}, ${g}, ${b})`;
  const colorName = getNameOfColor(r, g, b);

  const handleSliderChange = (channel: 'r' | 'g' | 'b', val: number) => {
    // Wrap state changes in React v19 startTransition to keep the UI smooth and avoid blocking user interaction
    startTransition(() => {
      onChange({
        r: channel === 'r' ? val : r,
        g: channel === 'g' ? val : g,
        b: channel === 'b' ? val : b,
      });
    });
  };

  const currentMixInfo = () => {
    if (r === 255 && g === 0 && b === 0) {
      return "Only RED turned on! R is at maximum (255) while Green and Blue are resting.";
    }
    if (r === 0 && g === 255 && b === 0) {
      return "Only GREEN turned on! G is at maximum (255) while Red and Blue are resting.";
    }
    if (r === 0 && g === 0 && b === 255) {
      return "Only BLUE turned on! B is at maximum (255) while Red and Green are resting.";
    }
    return "You are mixing individual channels now! See how adding colors together changes the spotlight.";
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white border-4 border-slate-700 rounded-3xl p-5 md:p-6 shadow-[8px_8px_0px_0px_rgba(51,65,85,1)]">
      {/* Visual Title / Banner inside Mixer */}
      <div className="flex items-center justify-between border-b-2 border-dashed border-slate-200 pb-3 mb-5">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-500 font-bold border-2 border-indigo-400">
            🧪
          </div>
          <h3 className="font-display font-bold text-lg md:text-xl text-slate-800 tracking-wide">
            Your Magic RGB Mixing Cauldron
          </h3>
        </div>
        
        {lastSelectedShape && (
          <span className="text-xs font-bold bg-slate-100 px-3 py-1 rounded-full text-slate-600 font-mono border border-slate-200">
            Shape: {lastSelectedShape.toUpperCase()}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Sliders Configuration: 7 columns */}
        <div className="md:col-span-7 flex flex-col gap-4">
          
          {/* RED SLIDER */}
          <div className="p-3 bg-red-50/50 rounded-2xl border-2 border-red-100 relative group/slider-red transition-all duration-250">
            {/* Animated friendly slider tooltip hint */}
            <div className="absolute -top-7 left-3 opacity-0 group-hover/slider-red:opacity-100 translate-y-1 group-hover/slider-red:translate-y-0 transition-all duration-200 pointer-events-none bg-slate-900 border border-slate-700 text-white text-[10px] font-black px-2.5 py-1 rounded-xl shadow-lg z-20 whitespace-nowrap">
              💡 Drag to make the RED light shine brighter! (0 to 255)
            </div>

            <div className="flex justify-between items-center mb-1.5">
              <span className="font-display font-black text-red-600 flex items-center gap-1 text-base md:text-lg">
                🔴 RED Channel (R)
              </span>
              <span className="bg-red-400 text-white font-mono font-black px-3 py-0.5 rounded-full text-sm border-2 border-red-500 shadow-sm">
                {r}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="255"
              step="5"
              value={r}
              onChange={(e) => handleSliderChange('r', parseInt(e.target.value))}
              className="w-full accent-red-500 h-3 bg-red-100 rounded-lg cursor-pointer border border-red-200"
            />
            <div className="flex justify-between text-[11px] font-bold text-red-400 font-mono mt-1">
              <span>0 (None)</span>
              <span>128 (Half)</span>
              <span>255 (Full)</span>
            </div>
          </div>

          {/* GREEN SLIDER */}
          <div className="p-3 bg-emerald-50/50 rounded-2xl border-2 border-emerald-100 relative group/slider-green transition-all duration-250">
            {/* Animated friendly slider tooltip hint */}
            <div className="absolute -top-7 left-3 opacity-0 group-hover/slider-green:opacity-100 translate-y-1 group-hover/slider-green:translate-y-0 transition-all duration-200 pointer-events-none bg-slate-900 border border-slate-700 text-white text-[10px] font-black px-2.5 py-1 rounded-xl shadow-lg z-20 whitespace-nowrap">
              🧪 Slide to blend in the GREEN laser beam! (0 to 255)
            </div>

            <div className="flex justify-between items-center mb-1.5">
              <span className="font-display font-black text-emerald-600 flex items-center gap-1 text-base md:text-lg">
                🟢 GREEN Channel (G)
              </span>
              <span className="bg-emerald-400 text-white font-mono font-black px-3 py-0.5 rounded-full text-sm border-2 border-emerald-500 shadow-sm">
                {g}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="255"
              step="5"
              value={g}
              onChange={(e) => handleSliderChange('g', parseInt(e.target.value))}
              className="w-full accent-emerald-500 h-3 bg-emerald-100 rounded-lg cursor-pointer border border-emerald-200"
            />
            <div className="flex justify-between text-[11px] font-bold text-emerald-400 font-mono mt-1">
              <span>0 (None)</span>
              <span>128 (Half)</span>
              <span>255 (Full)</span>
            </div>
          </div>

          {/* BLUE SLIDER */}
          <div className="p-3 bg-blue-50/50 rounded-2xl border-2 border-blue-100 relative group/slider-blue transition-all duration-250">
            {/* Animated friendly slider tooltip hint */}
            <div className="absolute -top-7 left-3 opacity-0 group-hover/slider-blue:opacity-100 translate-y-1 group-hover/slider-blue:translate-y-0 transition-all duration-200 pointer-events-none bg-slate-900 border border-slate-700 text-white text-[10px] font-black px-2.5 py-1 rounded-xl shadow-lg z-20 whitespace-nowrap">
              ⚡ Boost the BLUE lightning energy! (0 to 255)
            </div>

            <div className="flex justify-between items-center mb-1.5">
              <span className="font-display font-black text-blue-600 flex items-center gap-1 text-base md:text-lg">
                🔵 BLUE Channel (B)
              </span>
              <span className="bg-blue-400 text-white font-mono font-black px-3 py-0.5 rounded-full text-sm border-2 border-blue-500 shadow-sm">
                {b}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="255"
              step="5"
              value={b}
              onChange={(e) => handleSliderChange('b', parseInt(e.target.value))}
              className="w-full accent-blue-500 h-3 bg-blue-100 rounded-lg cursor-pointer border border-blue-200"
            />
            <div className="flex justify-between text-[11px] font-bold text-blue-400 font-mono mt-1">
              <span>0 (None)</span>
              <span>128 (Half)</span>
              <span>255 (Full)</span>
            </div>
          </div>

        </div>

        {/* Display / Cauldron Result: 5 columns */}
        <div className="md:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-44 h-44 flex items-center justify-center">
            
            {/* Outer animated rotating cloud frame */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
              className="absolute inset-0 border-4 border-dashed border-slate-300 rounded-full"
            />

            {/* Main Result Bubble Circle */}
            <motion.div
              animate={{
                scale: [1, 1.03, 1],
                borderRadius: ["42% 58% 70% 30% / 45% 45% 55% 55%", "70% 30% 52% 48% / 60% 40% 60% 40%", "42% 58% 70% 30% / 45% 45% 55% 55%"]
              }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="w-36 h-36 border-4 border-slate-700 shadow-xl flex flex-col items-center justify-center relative overflow-hidden transition-colors duration-150"
              style={{ backgroundColor: mixColor }}
            >
              {/* Stars reflection effect on bubble */}
              <div className="absolute top-2 left-6 w-5 h-2 bg-white/40 rounded-full rotate-[-15deg]" />
              <div className="absolute top-5 left-3 w-2 h-2 bg-white/35 rounded-full" />
              
              {/* Inner details */}
              <div className="z-10 text-center select-none filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                <span className="text-white font-display font-black text-sm tracking-wide block">
                  R: {r}
                </span>
                <span className="text-white font-display font-black text-sm tracking-wide block">
                  G: {g}
                </span>
                <span className="text-white font-display font-black text-sm tracking-wide block">
                  B: {b}
                </span>
              </div>
            </motion.div>

            {/* Glowing stars */}
            <div className="absolute -top-1 -right-1 text-yellow-400">
              <Sparkles className="w-6 h-6 animate-pulse fill-current" />
            </div>
          </div>

          {/* Mixed Color Label */}
          <div className="mt-4 text-center relative group/cauldron">
            <span className="block font-display font-black text-xl text-slate-800 tracking-wide filter drop-shadow-sm select-none">
              {colorName}
            </span>
            <span className="block text-xs font-bold text-slate-500 mt-1 max-w-[200px] leading-relaxed mx-auto select-none">
              {currentMixInfo()}
            </span>
            
            {/* Hover tooltip for mixed color potion */}
            <div className="absolute -top-11 left-1/2 -translate-x-1/2 opacity-0 group-hover/cauldron:opacity-100 translate-y-1 group-hover/cauldron:translate-y-0 transition-all duration-250 pointer-events-none bg-slate-900 border border-slate-700 text-white text-[10px] font-black px-2.5 py-1 rounded-xl shadow-lg z-20 whitespace-nowrap">
              🔮 Fused Formula Color Name!
              
              {/* Tooltip bottom pointer */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-t-4 border-t-slate-900 border-x-4 border-x-transparent" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

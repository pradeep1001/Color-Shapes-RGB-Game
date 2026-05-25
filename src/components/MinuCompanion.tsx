import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Glasses, FlaskConical } from 'lucide-react';

interface MinuProps {
  expression: 'idle' | 'happy' | 'think' | 'success' | 'encourage';
  message: string;
  onVoiceToggle?: () => void;
  voiceEnabled: boolean;
}

export default function MinuCompanion({
  expression,
  message,
  onVoiceToggle,
  voiceEnabled,
}: MinuProps) {
  // Retreive Minu's cute reactive expressions
  const getEyesAndGlasses = () => {
    // Large round glasses are central to Minu's nerdy child genius aesthetic
    const GlassesFrame = () => (
      <g id="minu-glasses">
        {/* Left lens frame */}
        <circle
          cx="20"
          cy="26"
          r="14"
          fill="none"
          stroke="#06b6d4" // Bright cyan 500
          strokeWidth="3.5"
          className="filter drop-shadow-[0_0_4px_rgba(6,182,212,0.8)]"
        />
        {/* Right lens frame */}
        <circle
          cx="50"
          cy="26"
          r="14"
          fill="none"
          stroke="#06b6d4"
          strokeWidth="3.5"
          className="filter drop-shadow-[0_0_4px_rgba(6,182,212,0.8)]"
        />
        {/* Glasses connector bridge */}
        <path
          d="M 34,26 L 36,26"
          stroke="#06b6d4"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Left ear support stem */}
        <path
          d="M 6,26 L 2,26"
          stroke="#06b6d4"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Right ear support stem */}
        <path
          d="M 64,26 L 68,26"
          stroke="#06b6d4"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Cute glass shine reflection */}
        <path
          d="M 23,17 A 10 10 0 0 1 29,23"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M 53,17 A 10 10 0 0 1 59,23"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
      </g>
    );

    switch (expression) {
      case 'happy':
      case 'success':
        // Extremely joyed closed smiling arches of pure science victory!
        return (
          <g>
            {/* Eyes inside */}
            <path
              d="M 14,26 Q 20,20 26,26"
              stroke="#1e293b"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 44,26 Q 50,20 56,26"
              stroke="#1e293b"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            {GlassesFrame()}
          </g>
        );
      case 'think':
        // Left eye inquisitively wide, right eye squinting
        return (
          <g>
            {/* Left Eye */}
            <circle cx="20" cy="26" r="4.5" fill="#1e293b" />
            <circle cx="18" cy="24" r="1.5" fill="white" />
            
            {/* Right eye wondering arch */}
            <path
              d="M 45,28 Q 50,24 55,27"
              stroke="#1e293b"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            {GlassesFrame()}
          </g>
        );
      case 'encourage':
        // Gentle caring eyes that blink warmly
        return (
          <g>
            <ellipse cx="20" cy="26" rx="4" ry="4.5" fill="#1e293b" />
            <ellipse cx="50" cy="26" rx="4" ry="4.5" fill="#1e293b" />
            <circle cx="18.5" cy="24" r="1.5" fill="white" />
            <circle cx="48.5" cy="24" r="1.5" fill="white" />
            {GlassesFrame()}
          </g>
        );
      case 'idle':
      default:
        // Huge curious open eyes wondering about RGB science!
        return (
          <g>
            {/* Eyes */}
            <circle cx="20" cy="26" r="5" fill="#1e293b" />
            <circle cx="50" cy="26" r="5" fill="#1e293b" />
            {/* High-quality gleam spots */}
            <circle cx="18" cy="24" r="2" fill="white" />
            <circle cx="48" cy="24" r="2" fill="white" />
            <circle cx="21" cy="27.5" r="0.8" fill="white" />
            <circle cx="51" cy="27.5" r="0.8" fill="white" />
            {GlassesFrame()}
          </g>
        );
    }
  };

  const getMouth = () => {
    switch (expression) {
      case 'happy':
      case 'success':
        // Wide cheerful laughing mouth with pink tongue!
        return (
          <g>
            <path
              d="M 30,37 Q 35,46 40,37 Z"
              fill="#f43f5e"
              stroke="#1e293b"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path d="M 32,41 Q 35,39 38,41" fill="#fecdd3" />
          </g>
        );
      case 'think':
        // Cute wavy squiggly mouth
        return (
          <path
            d="M 32,38 Q 35,35 38,38"
            stroke="#1e293b"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        );
      case 'encourage':
        // Gentle sweet warm smile
        return (
          <path
            d="M 31,37 Q 35,42 39,37"
            stroke="#1e293b"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        );
      case 'idle':
      default:
        // Sweet child-like happy open curve smile
        return (
          <path
            d="M 31,36 Q 35,43 39,36"
            stroke="#1e293b"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        );
    }
  };

  return (
    <div id="minu-companion-section" className="flex flex-col md:flex-row items-center justify-center gap-6 max-w-2xl mx-auto my-6 px-4">
      
      {/* Minu the Girl Character: Fully drawn Custom Animated SVG Mascot */}
      <motion.div
        animate={
          expression === 'happy' || expression === 'success'
            ? {
                y: [0, -20, 0, -12, 0],
                rotate: [0, 4, -4, 2, 0],
                scale: [1, 1.08, 1],
              }
            : {
                y: [0, -6, 0],
              }
        }
        transition={{
          repeat: expression === 'idle' ? Infinity : 0,
          duration: expression === 'idle' ? 3.5 : 0.65,
          ease: 'easeInOut',
        }}
        className="relative flex-shrink-0 cursor-pointer group"
      >
        {/* Soft magical circular glow aura */}
        <div className="absolute inset-0 bg-cyan-300/20 blur-2xl rounded-full scale-125 group-hover:bg-cyan-300/40 transition-all duration-300" />

        {/* Floating chemistry bubbles of RGB lighting */}
        {(expression === 'happy' || expression === 'success') && (
          <>
            <motion.div
              animate={{ scale: [0.6, 1.3, 0.6], y: [-15, -45], x: [-15, -30], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
              className="absolute text-red-500 top-0 left-0"
            >
              <div className="w-4 h-4 rounded-full bg-red-500/80 border border-white filter drop-shadow" />
            </motion.div>
            <motion.div
              animate={{ scale: [0.6, 1.4, 0.6], y: [-25, -60], x: [15, 35], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1.4, delay: 0.15 }}
              className="absolute text-emerald-500 top-2 right-0"
            >
              <div className="w-5 h-5 rounded-full bg-emerald-500/80 border border-white filter drop-shadow" />
            </motion.div>
            <motion.div
              animate={{ scale: [0.5, 1.2, 0.5], y: [-10, -35], x: [5, 15], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1.1, delay: 0.3 }}
              className="absolute text-blue-500 -top-4 left-1/2"
            >
              <div className="w-3.5 h-3.5 rounded-full bg-blue-500/80 border border-white filter drop-shadow" />
            </motion.div>
          </>
        )}

        {/* SVG Drawing of Minu */}
        <svg
          width="120"
          height="120"
          viewBox="0 0 70 70"
          className="filter drop-shadow-md relative z-10"
        >
          {/* Hair back group */}
          <g id="minu-hair-back">
            {/* Cute bouncing ponytails/pigtails on left & right */}
            {/* Left pigtail */}
            <ellipse
              cx="4"
              cy="20"
              rx="6"
              ry="10"
              fill="#7c2d12" // Deep premium brown hair
              transform="rotate(-15 4 20)"
            />
            {/* Right pigtail */}
            <ellipse
              cx="66"
              cy="20"
              rx="6"
              ry="10"
              fill="#7c2d12"
              transform="rotate(15 66 20)"
            />
            {/* Pigtail hair-ties (Pink bows) */}
            <circle cx="7" cy="14" r="2.5" fill="#ec4899" />
            <circle cx="63" cy="14" r="2.5" fill="#ec4899" />
          </g>

          {/* Main Head Base */}
          <g id="minu-head">
            {/* Soft rounded child chin shape */}
            <ellipse cx="35" cy="30" rx="22" ry="19" fill="#ffedd5" /> {/* Light peach skin */}
            
            {/* Hair bangs / front haircut */}
            <path
              d="M 13,26 C 14,14 56,14 57,26 C 53,20 48,16 35,18 C 22,16 17,20 13,26 Z"
              fill="#7c2d12"
            />
            {/* Tiny cute ears */}
            <circle cx="12" cy="29" r="3.5" fill="#ffedd5" />
            <circle cx="58" cy="29" r="3.5" fill="#ffedd5" />
            
            {/* Blushing warm coral cheeks */}
            <circle cx="20" cy="35" r="3.5" fill="#fca5a5" opacity="0.6" />
            <circle cx="50" cy="35" r="3.5" fill="#fca5a5" opacity="0.6" />

            {/* Glowing cute nerd girl eyes detail */}
            {getEyesAndGlasses()}

            {/* Playful mouth */}
            {getMouth()}
          </g>

          {/* White Lab Coat clothing body */}
          <g id="minu-body">
            {/* Neck bridge */}
            <rect x="31" y="44" width="8" height="6" fill="#ffedd5" />
            
            {/* Lab coat shoulders and dress */}
            <path
              d="M 20,49 L 50,49 L 58,68 L 12,68 Z"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />

            {/* Inner colorful science polo shirt */}
            <path
              d="M 30,49 L 40,49 L 35,56 Z"
              fill="#ec4899" // Fun pink striped shirt visible at V-neck
            />
            {/* Blue stripe layered inside */}
            <line x1="32" y1="52" x2="38" y2="52" stroke="#3b82f6" strokeWidth="1.5" />
            
            {/* Lab coat collar flaps */}
            <polygon points="20,49 28,49 25,58" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
            <polygon points="50,49 42,49 45,58" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />

            {/* Cute little science badge pinned to her coat pocket (Atom/Atom symbol) */}
            <circle cx="48" cy="58" r="3.5" fill="#10b981" />
            <circle cx="48" cy="58" r="2.2" fill="white" />
            <circle cx="48" cy="58" r="0.8" fill="#10b981" />

            {/* Lab coat center crease line & buttons */}
            <line x1="35" y1="56" x2="35" y2="68" stroke="#cbd5e1" strokeWidth="2.5" />
            <circle cx="35" cy="59" r="1.5" fill="#e2e8f0" />
            <circle cx="35" cy="64" r="1.5" fill="#e2e8f0" />
          </g>
        </svg>

        {/* Cute science-badge description label */}
        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 bg-cyan-600 text-white font-sans font-black text-xs px-3 py-0.5 rounded-full border-2 border-white shadow-md tracking-wider">
          MINU 🔬
        </div>
      </motion.div>

      {/* Science Lab Speech Bubble Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ type: 'spring', damping: 15 }}
        className="relative bg-white border-4 border-slate-700/80 rounded-2xl p-4 md:p-5 shadow-[5px_5px_0px_0px_rgba(51,65,85,0.9)] max-w-full md:max-w-md w-full flex flex-col justify-between"
      >
        {/* Left triangle pointer for desktop, top for mobile */}
        <div className="hidden md:block absolute top-1/2 -left-4 transform -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-12 border-r-slate-700" />
        <div className="hidden md:block absolute top-1/2 -left-3 transform -translate-y-1/2 w-0 h-0 border-t-6 border-t-transparent border-b-6 border-b-transparent border-r-10 border-r-white" />

        <div className="md:hidden absolute -top-4 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-12 border-b-slate-700" />
        <div className="md:hidden absolute -top-3 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-6 border-l-transparent border-r-6 border-r-transparent border-b-10 border-b-white" />

        {/* Main Content Speech */}
        <div className="text-slate-800 text-base md:text-lg font-bold font-sans tracking-wide leading-relaxed text-center md:text-left">
          {message}
        </div>

        {/* Audio control line */}
        {onVoiceToggle && (
          <div className="mt-4 flex justify-between items-center bg-slate-50 p-1.5 rounded-xl border border-slate-100">
            <span className="text-[10px] font-bold text-slate-500 font-sans flex items-center gap-1 pl-1">
              <FlaskConical className="w-3.5 h-3.5 text-cyan-500 animate-pulse" />
              Minu's Science Soundboard
            </span>
            <button
              onClick={onVoiceToggle}
              className={`flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-bold border transition-all duration-200 outline-none select-none active:scale-95 cursor-pointer ${
                voiceEnabled
                  ? 'bg-cyan-100 hover:bg-cyan-200 border-cyan-300 text-cyan-800'
                  : 'bg-slate-200 hover:bg-slate-300 border-slate-300 text-slate-500'
              }`}
            >
              <span>{voiceEnabled ? '🔊 Speaking ON' : '🔇 Muted'}</span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

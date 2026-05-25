import React, { useState, useEffect, useRef, useTransition, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, RotateCcw, Volume2, ShieldAlert } from 'lucide-react';
import { ShapeConfig, ShapeType, Riddle, Particle } from './types';
import MinuCompanion from './components/MinuCompanion';
import ShapeExplorer from './components/ShapeExplorer';
import RGBMixer from './components/RGBMixer';
import GameStats from './components/GameStats';
import Confetti from './components/Confetti';

// Sound effects generator using built-in web audio synthesis
function playSoundEffect(type: 'click' | 'success' | 'wrong' | 'complete' = 'click') {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.12);
      
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.13);
    } else if (type === 'success') {
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc1.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
      gain1.gain.setValueAtTime(0.08, ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start();
      osc1.stop(ctx.currentTime + 0.22);
      
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(783.99, ctx.currentTime + 0.1); // G5
      osc2.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.18); // C6
      gain2.gain.setValueAtTime(0.08, ctx.currentTime + 0.1);
      gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start();
      osc2.stop(ctx.currentTime + 0.32);
    } else if (type === 'wrong') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(200, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(90, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, ctx.currentTime);
      
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.24);
    } else if (type === 'complete') {
      const notes = [392.00, 523.25, 659.25, 783.99, 1046.50]; // G4, C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
        gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 0.35);
      });
    }
  } catch (err) {
    console.warn("Sound context failed:", err);
  }
}

// Speaks words using browser Web Speech Synthesizer
function speakText(text: string, enabled: boolean) {
  if (!enabled) return;
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.25; // Playful, higher pitched voice
      window.speechSynthesis.speak(utterance);
    }
  } catch (err) {
    console.warn("Speech API speech error:", err);
  }
}

export default function App() {
  const [, startTransition] = useTransition();

  // 1. Shapes Configurations Memo
  const shapes: ShapeConfig[] = useMemo(() => [
    {
      type: 'triangle',
      name: 'triangle',
      colorName: 'Red',
      rgb: { r: 255, g: 0, b: 0 },
      colorClass: 'text-red-500',
      borderColorClass: 'border-red-500',
      glowClass: 'shadow-red-glow',
      bgLightClass: 'bg-red-50',
      soundLabel: 'Red Triangle',
      funnyFact: 'My RED Triangle has 3 sharp points! Just like a delicious slice of pizza! 🍕 Click it and look at R going all the way to maximum Red 255!',
      kawaiiFace: { eyes: 'round', mouth: 'smile', blush: true }
    },
    {
      type: 'circle',
      name: 'circle',
      colorName: 'Green',
      rgb: { r: 0, g: 255, b: 0 },
      colorClass: 'text-emerald-500',
      borderColorClass: 'border-emerald-500',
      glowClass: 'shadow-green-glow',
      bgLightClass: 'bg-emerald-50',
      soundLabel: 'Green Circle',
      funnyFact: 'My GREEN Circle is perfectly round like a bubbling molecule! 🟢 It has zero corners! It represents pure Green with G equals 255!',
      kawaiiFace: { eyes: 'winking', mouth: 'laugh', blush: true }
    },
    {
      type: 'square',
      name: 'square',
      colorName: 'Blue',
      rgb: { r: 0, g: 0, b: 255 },
      colorClass: 'text-blue-500',
      borderColorClass: 'border-blue-500',
      glowClass: 'shadow-blue-glow',
      bgLightClass: 'bg-blue-50',
      soundLabel: 'Blue Square',
      funnyFact: 'My BLUE Square has 4 perfect equal corners! 🟦 Shines like a refreshing swimming pool! Blue is glowing pure with B at max 255!',
      kawaiiFace: { eyes: 'happy', mouth: 'tongue', blush: true }
    }
  ], []);

  // 2. Riddle Quest Series State
  const riddles: Riddle[] = useMemo(() => [
    {
      id: 'quiz-1',
      question: "Hello science friend! Can you locate the shape with RED light shining at max scale (255) here in my lab?",
      hint: "It has exactly three corners like a funny party safety cone!",
      voicePrompt: "Can you locate the shape that has RED light shining at 255? Tap it!",
      targetShape: 'triangle',
      type: 'color'
    },
    {
      id: 'quiz-2',
      question: "Wonderful! Let's examine the shape that sparkles GREEN! G is awake at max 255 while Red and Blue are sleeping!",
      hint: "It has no corners at all, and rolls around like a cute green test tube lid!",
      voicePrompt: "Let's seek the shape that sparkles GREEN! Tap on it!",
      targetShape: 'circle',
      type: 'shape'
    },
    {
      id: 'quiz-3',
      question: "Super! Find the shape that glows with BLUE light at max scale (B=255)! It is our blue color filter!",
      hint: "It boasts four equal corners and looks like a royal blue crystal ice block!",
      voicePrompt: "Find the shape that glows with BLUE light! B equals 255!",
      targetShape: 'square',
      type: 'color'
    },
    {
      id: 'quiz-4',
      question: "Lab Genius! Solve the secret formula code: R=255, G=0, B=0. Tell Minu which shape matches this layout!",
      hint: "R=255 stands for pure RED! Which red shape has 3 pointy tips?",
      voicePrompt: "Which shape has the code: R is 255, G and B are 0?",
      targetShape: 'triangle',
      type: 'rgb_match'
    },
    {
      id: 'quiz-5',
      question: "Final experiment level! Solve the RGB code: R=0, G=0, B=255. Which shape holds this blue code?",
      hint: "B=255 is pure BLUE! Find the classic square block on the screen!",
      voicePrompt: "Where is the shape that has R equals 0, G equals 0, and B equals 255?",
      targetShape: 'square',
      type: 'rgb_match'
    }
  ], []);

  // 3. Core Engine States
  const [r, setR] = useState<number>(255);
  const [g, setG] = useState<number>(0);
  const [b, setB] = useState<number>(0);
  const [activeShape, setActiveShape] = useState<ShapeType | null>('triangle');
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [mode, setMode] = useState<'explore' | 'challenge'>('explore');
  const [challengeIndex, setChallengeIndex] = useState<number>(0);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  
  // High Score and Streak History Local Storage Persistence
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('minu_lab_high_score');
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [highStreak, setHighStreak] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('minu_lab_high_streak');
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [streakHistory, setStreakHistory] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('minu_lab_streak_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Confetti particles array
  const [particles, setParticles] = useState<Particle[]>([]);
  const particleIdCounter = useRef<number>(0);
  const questTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextRiddleTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Mascot states - Minu replaces Sparky
  const [minuExpression, setMinuExpression] = useState<'idle' | 'happy' | 'think' | 'success' | 'encourage'>('idle');
  const [minuMessage, setMinuMessage] = useState<string>("Welcome to my lab! I am Minu! 🔬 Click on any shapes to see their glowing RGB lights, or try the Quest!");
  const [questComplete, setQuestComplete] = useState<boolean>(false);

  // Sync Score history with local storage
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      try {
        localStorage.setItem('minu_lab_high_score', score.toString());
      } catch (err) {
        console.warn(err);
      }
    }
  }, [score, highScore]);

  // Sync Streak history with local storage
  useEffect(() => {
    if (streak > highStreak) {
      setHighStreak(streak);
      try {
        localStorage.setItem('minu_lab_high_streak', streak.toString());
      } catch (err) {
        console.warn(err);
      }
    }
  }, [streak, highStreak]);

  // Utility to record recent streaks to history
  const addStreakToHistory = (finalStreak: number) => {
    if (finalStreak <= 0) return;
    setStreakHistory((prev) => {
      // Keep only last 8 recent streaks
      const updated = [finalStreak, ...prev].slice(0, 8);
      try {
        localStorage.setItem('minu_lab_streak_history', JSON.stringify(updated));
      } catch (err) {
        console.warn(err);
      }
      return updated;
    });
  };

  // Utility to clear streak history cleanly
  const handleClearHistory = () => {
    playSoundEffect('click');
    setStreakHistory([]);
    setHighScore(0);
    setHighStreak(0);
    try {
      localStorage.removeItem('minu_lab_streak_history');
      localStorage.removeItem('minu_lab_high_score');
      localStorage.removeItem('minu_lab_high_streak');
    } catch (err) {
      console.warn(err);
    }
    setMinuExpression('happy');
    setMinuMessage("Statistics and all-time records have been reset successfully! Ready for cataloging new findings!");
  };

  // Initial welcome greeting
  useEffect(() => {
    const timer = setTimeout(() => {
      speakText("Welcome to Minu's Lab! Let's examine our magical RGB glowing shapes together!", voiceEnabled);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // Trigger speech whenever Minu's message changes
  useEffect(() => {
    speakText(minuMessage, voiceEnabled);
  }, [minuMessage]);

  // Handle Free-Play or Challenge Selection Switch
  const toggleMode = () => {
    playSoundEffect('click');
    setQuestComplete(false);
    
    if (mode === 'explore') {
      setMode('challenge');
      setChallengeIndex(0);
      setMinuExpression('think');
      setMinuMessage(riddles[0].question);
    } else {
      setMode('explore');
      setMinuExpression('idle');
      setMinuMessage("You are back in Free-Play! Mix and experiment with the color dials as much as you like!");
    }
  };

  // Sound Mute-Unmute Switcher
  const toggleVoice = () => {
    playSoundEffect('click');
    const newVal = !voiceEnabled;
    setVoiceEnabled(newVal);
    if (!newVal) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } else {
      setTimeout(() => {
        speakText("Yay! Minu is back talking!", true);
      }, 100);
    }
  };

  // Reset Score & States
  const resetScore = () => {
    if (questTimeoutRef.current) clearTimeout(questTimeoutRef.current);
    if (nextRiddleTimeoutRef.current) clearTimeout(nextRiddleTimeoutRef.current);
    playSoundEffect('click');
    if (streak > 0) {
      addStreakToHistory(streak);
    }
    setScore(0);
    setStreak(0);
    setMode('explore');
    setChallengeIndex(0);
    setQuestComplete(false);
    setR(255);
    setG(0);
    setB(0);
    setActiveShape('triangle');
    setMinuExpression('idle');
    setMinuMessage("Lab reset! Let's start a fresh experiment together. Tap any shape!");
  };

  // Master generator of starry confetti physics burst
  const triggerConfettiAt = (x: number, y: number, colorPreset: 'red' | 'green' | 'blue' | 'rainbow') => {
    const rainbowColors = ['#f43f5e', '#10b981', '#3b82f6', '#fbbf24', '#a855f7', '#ec4899'];
    const newParticles: Particle[] = [];
    
    let palette = rainbowColors;
    if (colorPreset === 'red') palette = ['#ef4444', '#f87171', '#fee2e2', '#fca5a5'];
    if (colorPreset === 'green') palette = ['#10b981', '#34d399', '#d1fae5', '#a7f3d0'];
    if (colorPreset === 'blue') palette = ['#3b82f6', '#60a5fa', '#dbeafe', '#bfdbfe'];

    for (let i = 0; i < 28; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 8;
      const size = 12 + Math.random() * 20;
      const randColor = palette[Math.floor(Math.random() * palette.length)];
      const shapesArr: ('star' | 'circle' | 'diamond')[] = ['star', 'circle', 'diamond'];
      const randShape = shapesArr[Math.floor(Math.random() * shapesArr.length)];

      newParticles.push({
        id: ++particleIdCounter.current,
        x,
        y: y - 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5,
        color: randColor,
        size,
        shape: randShape,
        rotation: Math.random() * 360,
        spin: -2 + Math.random() * 4,
        opacity: 1
      });
    }

    setParticles((prev) => [...prev, ...newParticles]);

    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 1500);
  };

  // Main interaction handler when children click a shape
  const handleShapeClick = (shapeType: ShapeType, event: React.MouseEvent<HTMLDivElement>) => {
    const shapeConfig = shapes.find((s) => s.type === shapeType);
    if (!shapeConfig) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    if (mode === 'explore') {
      playSoundEffect('click');
      startTransition(() => {
        setActiveShape(shapeType);
        setR(shapeConfig.rgb.r);
        setG(shapeConfig.rgb.g);
        setB(shapeConfig.rgb.b);
        setScore((prev) => prev + 1);
        setMinuExpression('happy');
        setMinuMessage(`Woohoo! You analyzed the ${shapeConfig.colorName} ${shapeConfig.type}! Red is ${shapeConfig.rgb.r}, Green is ${shapeConfig.rgb.g}, and Blue is ${shapeConfig.rgb.b}! ${shapeConfig.funnyFact}`);
      });
      triggerConfettiAt(x, y, shapeType as any);

    } else {
      const currentRiddle = riddles[challengeIndex];
      const isCorrect = currentRiddle.targetShape === shapeType;

      if (isCorrect) {
        playSoundEffect('success');
        triggerConfettiAt(x, y, 'rainbow');
        
        startTransition(() => {
          setActiveShape(shapeType);
          setR(shapeConfig.rgb.r);
          setG(shapeConfig.rgb.g);
          setB(shapeConfig.rgb.b);
          setScore((prev) => prev + 10);
          setStreak((prev) => prev + 1);
          setMinuExpression('success');
        });

        if (challengeIndex >= riddles.length - 1) {
          questTimeoutRef.current = setTimeout(() => {
            playSoundEffect('complete');
            setQuestComplete(true);
            setMinuExpression('happy');
            setMinuMessage("🎉 AMAZING RESEARCH WORKS! You completed all my laboratory experiments! You are now an officially licensed RGB Color Genius in Minu's Lab!");
            addStreakToHistory(streak + 1);
          }, 600);
        } else {
          const rewards = [
            "Tremendous experiment! That is correct!",
            "Fascinating! You calculated that perfectly!",
            "Eureka! Spot on!",
            "Superb color science discovery!"
          ];
          const randomPhrase = rewards[Math.floor(Math.random() * rewards.length)];
          setMinuMessage(`${randomPhrase} Red is ${shapeConfig.rgb.r}, Green is ${shapeConfig.rgb.g}, and Blue is ${shapeConfig.rgb.b}! Next lab experiment card follows!`);

          nextRiddleTimeoutRef.current = setTimeout(() => {
            startTransition(() => {
              setChallengeIndex((prev) => prev + 1);
              setMinuExpression('think');
              setMinuMessage(riddles[challengeIndex + 1].question);
            });
          }, 3600);
        }
      } else {
        playSoundEffect('wrong');
        if (streak > 0) {
          addStreakToHistory(streak);
        }
        setStreak(0);
        setMinuExpression('encourage');
        setMinuMessage(`Oops! That's the ${shapeConfig.colorName} ${shapeConfig.type}! Minu's lab hint: ${currentRiddle.hint}`);
      }
    }
  };

  const handleMixerChange = (newRGB: { r: number; g: number; b: number }) => {
    setR(newRGB.r);
    setG(newRGB.g);
    setB(newRGB.b);
    
    const matchedShape = shapes.find(
      (s) => s.rgb.r === newRGB.r && s.rgb.g === newRGB.g && s.rgb.b === newRGB.b
    );
    if (matchedShape) {
      setActiveShape(matchedShape.type);
    } else {
      setActiveShape(null);
    }
  };

  const handlePlayAgain = () => {
    playSoundEffect('complete');
    setScore(0);
    setStreak(0);
    setChallengeIndex(0);
    setQuestComplete(false);
    setActiveShape('triangle');
    setR(255);
    setG(0);
    setB(0);
    setMinuExpression('think');
    setMinuMessage(riddles[0].question);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-indigo-50 via-sky-100 to-emerald-50 font-sans text-slate-800 pb-16 overflow-x-hidden">
      
      {/* BACKGROUND SCIENTIFIC GLOW & FLOATING LUMINOSITIES */}
      <div className="absolute inset-x-0 top-0 h-full pointer-events-none overflow-hidden select-none z-0">
        {/* Neon Glow particles floating */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-red-300/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-emerald-300/15 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl" />

        {/* Soft drift cartoon shapes */}
        <div className="absolute top-12 left-10 opacity-30 cloud-drift-1 w-24">
          <svg viewBox="0 0 100 60" fill="white">
            <path d="M20 50 C20 40 30 35 40 40 C45 35 60 35 65 45 C75 45 80 50 80 55 C80 58 75 60 70 60 L10 60 Z" />
          </svg>
        </div>
        <div className="absolute top-48 right-16 opacity-25 cloud-drift-2 w-32">
          <svg viewBox="0 0 100 60" fill="white">
            <path d="M20 50 C20 40 30 35 40 40 C45 35 60 35 65 45 C75 45 80 50 80 55 C80 58 75 60 70 60 L10 60 Z" />
          </svg>
        </div>
      </div>

      <Confetti particles={particles} />

      <main className="relative z-10 max-w-4xl mx-auto px-4 pt-6">
        
        {/* CARTOON-STYLE HEADING BANNER: MINU'S LAB BRAND */}
        <header className="text-center mb-6">
          <motion.div
            initial={{ scale: 0.82, y: -40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            transition={{ type: "spring", damping: 12, stiffness: 100 }}
            className="inline-block"
          >
            {/* Playful scientific neon board */}
            <div className="relative bg-gradient-to-r from-cyan-400 via-amber-400 to-pink-400 p-1.5 rounded-3xl shadow-[8px_8px_0px_0px_rgba(51,65,85,1)]">
              <div className="bg-white border-2 border-slate-700 px-8 py-3.5 rounded-[22px] select-none text-center">
                
                <div className="absolute -top-3 -left-3 text-3xl">🧪</div>
                <div className="absolute -bottom-3 -right-3 text-3xl animate-bounce">⚡</div>

                <h1 className="cartoon-title font-display font-black text-rose-500 text-4xl md:text-5xl tracking-wide select-none">
                  Minu’s Lab
                </h1>
                
                {/* Subtitle specified in requirement */}
                <p className="font-display font-extrabold text-cyan-600 text-sm md:text-base tracking-wide mt-1.5">
                  Kid’s Version : For kids aged 5 - 9
                </p>
                <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-1 font-mono">
                  ⚛️ The Magic School of RGB Color Fusion ⚛️
                </p>
              </div>
            </div>
          </motion.div>
        </header>

        {/* MINU MASCOT SYSTEM */}
        <section aria-label="Minu Mascot Chat Box">
          <MinuCompanion
            expression={minuExpression}
            message={minuMessage}
            onVoiceToggle={toggleVoice}
            voiceEnabled={voiceEnabled}
          />
        </section>

        {/* QUEST CELEBRATION BOX */}
        <AnimatePresence>
          {questComplete && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="max-w-xl mx-auto bg-emerald-50 border-4 border-slate-700 rounded-3xl p-6 text-center my-6 shadow-[8px_8px_0px_0px_rgba(51,65,85,1)] z-30 relative"
            >
              <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center mx-auto text-white text-3xl shadow-md border-2 border-white mb-3">
                👩‍🔬
              </div>
              <h2 className="font-display font-black text-slate-800 text-2xl tracking-wide">
                Fabulous Job, Scientific Expert!
              </h2>
              <p className="font-sans font-bold text-slate-600 text-sm mt-2 leading-relaxed">
                You correctly evaluated all lab research questions! 
                Your Sparkle score reached <span className="font-mono bg-white px-2.5 py-0.5 rounded border border-slate-300 font-extrabold text-indigo-600">{score}</span> points!
              </p>
              
              <div className="mt-5 flex gap-3 justify-center">
                <button
                  id="celebration-play-again"
                  onClick={handlePlayAgain}
                  className="bg-cyan-400 hover:bg-cyan-500 text-white font-display font-black text-base px-6 py-2.5 rounded-2xl border-4 border-slate-700 shadow-[4px_4px_0px_0px_rgba(51,65,85,1)] hover:shadow-none active:translate-x-1 active:translate-y-1 transition-all duration-150 cursor-pointer"
                >
                  Play Experiment Quest Again! 🔄
                </button>
                <button
                  onClick={toggleMode}
                  className="bg-amber-400 hover:bg-amber-500 text-white font-display font-black text-base px-6 py-2.5 rounded-2xl border-4 border-slate-700 shadow-[4px_4px_0px_0px_rgba(51,65,85,1)] hover:shadow-none active:translate-x-1 active:translate-y-1 transition-all duration-150 cursor-pointer"
                >
                  Just Free-Play! 🧪
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* GEOMETRIC SCIENCE SHAPES */}
        {!questComplete && (
          <section aria-label="Interactive Shapes Panel">
            <ShapeExplorer
              shapes={shapes}
              onShapeClick={handleShapeClick}
              activeShape={activeShape}
            />
          </section>
        )}

        {/* GIANT RGB SCIENTIFIC VALUES SCANNER DISPLAY */}
        {!questComplete && activeShape && (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-2xl mx-auto my-3 px-4"
          >
            <div className="bg-slate-800 text-white border-4 border-slate-900 rounded-3xl p-5 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-500 via-emerald-500 to-blue-500 animate-pulse" />
              <span className="block text-xs font-black tracking-widest text-slate-400 uppercase font-mono mb-2">
                🔬 Minu's Digital Spectrum Meter 📡
              </span>
              
              <div className="flex flex-wrap justify-center items-center gap-4 py-1">
                {/* R */}
                <span className="text-3 scale-anim text-3xl md:text-4xl font-display font-black text-red-400 tracking-wide filter drop-shadow">
                  R: <span className="font-mono bg-slate-900/40 px-3 py-1 pb-1.5 rounded-2xl border-2 border-red-500/30 text-white">{r}</span>
                </span>
                <span className="text-xl text-slate-500 font-bold select-none">•</span>
                
                {/* G */}
                <span className="text-3xl md:text-4xl font-display font-black text-emerald-400 tracking-wide filter drop-shadow">
                  G: <span className="font-mono bg-slate-900/40 px-3 py-1 pb-1.5 rounded-2xl border-2 border-emerald-500/30 text-white">{g}</span>
                </span>
                <span className="text-xl text-slate-500 font-bold select-none">•</span>

                {/* B */}
                <span className="text-3xl md:text-4xl font-display font-black text-sky-400 tracking-wide filter drop-shadow">
                  B: <span className="font-mono bg-slate-900/40 px-3 py-1 pb-1.5 rounded-2xl border-2 border-sky-500/30 text-white">{b}</span>
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* CAULDRON MIXER CONTROL PANEL */}
        {!questComplete && (
          <section aria-label="Potions Control Sliders" className="my-6">
            <RGBMixer
              r={r}
              g={g}
              b={b}
              onChange={handleMixerChange}
              lastSelectedShape={activeShape}
            />
          </section>
        )}

        {/* PROGRESS GRAPHS & PARENTS GUIDE */}
        <section aria-label="Achievements Dashboard" className="my-6">
          <GameStats
            score={score}
            streak={streak}
            highScore={highScore}
            highStreak={highStreak}
            streakHistory={streakHistory}
            mode={mode}
            challengeIndex={challengeIndex}
            totalChallenges={riddles.length}
            onResetScore={resetScore}
            onToggleMode={toggleMode}
            onClearHistory={handleClearHistory}
          />
        </section>

      </main>

    </div>
  );
}

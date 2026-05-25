import React from 'react';
import { motion } from 'motion/react';
import { Award, RefreshCw, Star, Info, HelpCircle } from 'lucide-react';

interface GameStatsProps {
  score: number;
  streak: number;
  highScore: number;
  highStreak: number;
  streakHistory: number[];
  mode: 'explore' | 'challenge';
  challengeIndex: number;
  totalChallenges: number;
  onResetScore: () => void;
  onToggleMode: () => void;
  onClearHistory: () => void;
}

export default function GameStats({
  score,
  streak,
  highScore,
  highStreak,
  streakHistory,
  mode,
  challengeIndex,
  totalChallenges,
  onResetScore,
  onToggleMode,
  onClearHistory,
}: GameStatsProps) {
  return (
    <div className="w-full max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-2 mb-6">
      
      {/* COLUMN 1: SCORE & CHALLENGE LEADERBOARD */}
      <div className="bg-white border-4 border-slate-700 rounded-3xl p-5 shadow-[6px_6px_0px_0px_rgba(51,65,85,1)] flex flex-col justify-between relative group/stats">
        
        {/* Sparkle score header with hover tooltip hint */}
        <div>
          <div className="flex justify-between items-center mb-3 relative group/score-header">
            <h4 className="font-display font-black text-slate-800 text-lg flex items-center gap-1.5 select-none cursor-help">
              🏆 Sparkle Score
            </h4>
            
            <span className="text-xs font-black uppercase bg-indigo-50 border-2 border-indigo-200 text-indigo-700 px-2.5 py-0.5 rounded-full select-none">
              {mode === 'explore' ? 'Free-Play' : 'Hero Quest'}
            </span>

            {/* Tooltip hint on hover of title */}
            <div className="absolute -top-9 left-0 opacity-0 group-hover/score-header:opacity-100 translate-y-1 group-hover/score-header:translate-y-0 transition-all duration-200 pointer-events-none bg-slate-900 border border-slate-700 text-white text-[10px] font-black px-2 py-1 rounded-xl shadow-lg z-20 whitespace-nowrap">
              💫 Gain 10 points for every correct Lab Quiz query!
            </div>
          </div>

          <div className="flex items-center gap-4 my-2 group/score-badge relative">
            {/* Giant bouncy Star Card */}
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-16 h-16 bg-amber-400 rounded-2xl border-4 border-slate-700 shadow-md flex flex-col items-center justify-center text-white relative cursor-help"
            >
              <Star className="w-8 h-8 fill-yellow-100 text-yellow-100" />
              <div className="absolute -bottom-1 bg-amber-600 text-[10px] px-1.5 rounded-md font-sans font-extrabold font-mono">
                SCORE
              </div>
            </motion.div>

            <div>
              <div className="text-3xl font-display font-black text-slate-800 select-none">
                {score} <span className="text-sm font-bold text-slate-400">Stars</span>
              </div>
              
              {/* Tooltip description of streaks and history */}
              <div className="text-xs font-medium text-slate-500 select-none cursor-help group/curr-streak relative">
                {streak > 0 
                  ? `🔥 Winning streak: ${streak} in a row!` 
                  : "Go on! Keep exploring and answering!"}

                {/* current streak hover tooltip */}
                <span className="absolute -bottom-8 left-0 opacity-0 group-hover/curr-streak:opacity-100 translate-y-1 group-hover/curr-streak:translate-y-0 transition-all duration-200 pointer-events-none bg-slate-900 text-white text-[9.5px] font-black px-2 py-1 rounded-lg shadow z-30 whitespace-nowrap">
                  🎯 Clear multiple quizzes in a row to raise your streak!
                </span>
              </div>
            </div>

            {/* Hover tooltip for score badge */}
            <div className="absolute -top-7 right-0 opacity-0 group-hover/score-badge:opacity-100 translate-y-1 group-hover/score-badge:translate-y-0 transition-all duration-200 pointer-events-none bg-slate-900 border border-slate-700 text-white text-[10.5px] font-black px-2.5 py-1 rounded-xl shadow-lg z-20">
              💎 Score resets when you reset the lab!
            </div>
          </div>

          {/* ALL-TIME HIGH SCORES DISPLAY */}
          <div className="grid grid-cols-2 gap-3 mt-4 mb-2">
            
            {/* Record 1: High Score */}
            <div className="p-2.5 bg-rose-50 border-2 border-rose-150 rounded-2xl relative group/high-score">
              <span className="text-[10px] uppercase font-black tracking-wider text-rose-500 block select-none">
                👑 All-Time High
              </span>
              <span className="text-base font-display font-black text-rose-700 font-mono select-none">
                {highScore} Score
              </span>
              
              {/* Tooltip details */}
              <div className="absolute bottom-full left-1 translate-y-1 opacity-0 group-hover/high-score:opacity-100 group-hover/high-score:translate-y-0 transition-all duration-200 pointer-events-none bg-rose-950 text-white text-[9.5px] font-bold px-2 py-1 rounded-lg shadow-md mb-1 z-30 whitespace-nowrap border border-rose-800">
                ⭐ Highest rating achieved across visits!
              </div>
            </div>

            {/* Record 2: High Streak */}
            <div className="p-2.5 bg-amber-50 border-2 border-amber-150 rounded-2xl relative group/high-streak">
              <span className="text-[10px] uppercase font-black tracking-wider text-amber-600 block select-none">
                ⚡ Max Streak
              </span>
              <span className="text-base font-display font-black text-amber-700 font-mono select-none">
                🔥 {highStreak} Correct
              </span>
              
              {/* Tooltip details */}
              <div className="absolute bottom-full right-1 translate-y-1 opacity-0 group-hover/high-streak:opacity-100 group-hover/high-streak:translate-y-0 transition-all duration-200 pointer-events-none bg-amber-950 text-white text-[9.5px] font-bold px-2 py-1 rounded-lg shadow-md mb-1 z-30 whitespace-nowrap border border-amber-800">
                🔥 Most consecutive correct lab answers!
              </div>
            </div>

          </div>

          {/* STREAK HISTORY LOGS WITH MINI-VISUAL FLAGS */}
          <div className="mt-3 p-2.5 bg-slate-50 border-2 border-slate-200 rounded-2xl">
            <div className="flex justify-between items-center mb-1.5 relative group/history-header">
              <span className="text-[11px] font-extrabold text-slate-600 flex items-center gap-1 select-none cursor-help">
                📝 Recent Streak History
              </span>
              
              {streakHistory.length > 0 && (
                <button
                  onClick={onClearHistory}
                  className="text-[9.5px] font-black text-rose-500 bg-rose-50 hover:bg-rose-100 border border-rose-200 px-1.5 py-0.5 rounded cursor-pointer transition-colors active:scale-95"
                >
                  Clear History 🗑️
                </button>
              )}

              {/* Tooltip detail */}
              <div className="absolute -top-7 right-0 opacity-0 group-hover/history-header:opacity-100 translate-y-1 group-hover/history-header:translate-y-0 transition-all duration-200 pointer-events-none bg-slate-900 text-white text-[9px] font-bold px-2 py-1 rounded-lg shadow z-30 whitespace-nowrap">
                📋 Keeps track of your successful streak attempts!
              </div>
            </div>

            {streakHistory.length === 0 ? (
              <p className="text-[10px] font-bold text-slate-400 italic text-center py-1.5 leading-normal select-none">
                No past streaks recorded yet. Play under "Hero Quest"!
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5 py-1">
                {streakHistory.map((hStreak, hIdx) => (
                  <motion.div
                    key={hIdx}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center gap-0.5 bg-neutral-100 border border-neutral-300 font-mono text-[10.5px] font-black text-slate-700 px-2.5 py-0.5 rounded-full select-none"
                    title={`Streak record #${hIdx + 1}`}
                  >
                    <span>🔥</span>
                    <span>{hStreak}</span>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* If in Quest, show progress spheres */}
          {mode === 'challenge' && (
            <div className="mt-4 p-2.5 bg-indigo-50/50 border-2 border-indigo-100 rounded-xl">
              <div className="flex justify-between text-xs font-bold text-slate-600 mb-1.5">
                <span>Quest Progress:</span>
                <span>{challengeIndex + 1} / {totalChallenges} Tasks</span>
              </div>
              <div className="flex gap-1.5">
                {Array.from({ length: totalChallenges }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-3 flex-1 rounded-full border border-slate-300 transition-all duration-300 ${
                      i < challengeIndex
                        ? 'bg-emerald-400 border-emerald-500 shadow-sm'
                        : i === challengeIndex
                        ? 'bg-amber-400 border-amber-500 animate-pulse'
                        : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Play Controls line */}
        <div className="flex items-center gap-2 mt-5 pt-3 border-t-2 border-dashed border-slate-100">
          <button
            onClick={onToggleMode}
            className={`flex-1 font-display font-bold text-xs py-2 px-3 rounded-xl border-2 transition-all duration-150 select-none active:scale-95 flex items-center justify-center gap-1 cursor-pointer ${
              mode === 'challenge'
                ? 'bg-purple-100 hover:bg-purple-200 border-purple-400 text-purple-700 shadow-sm'
                : 'bg-emerald-100 hover:bg-emerald-200 border-emerald-400 text-emerald-800 shadow-sm'
            }`}
          >
            {mode === 'challenge' ? (
              <>
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Switch to Free-Play</span>
              </>
            ) : (
              <>
                <Award className="w-3.5 h-3.5" />
                <span>Start Challenge Quest!</span>
              </>
            )}
          </button>

          <button
            onClick={onResetScore}
            className="font-display font-medium text-xs py-2 px-3 bg-red-50 hover:bg-red-100 border-2 border-red-200 text-red-600 rounded-xl transition-all duration-150 select-none active:scale-95 flex items-center gap-1 cursor-pointer"
            title="Reset Game"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

      </div>

      {/* COLUMN 2: PARENTS & KIDS INFO: HOW RGB WORKS */}
      <div className="bg-white border-4 border-slate-700 rounded-3xl p-5 shadow-[6px_6px_0px_0px_rgba(51,65,85,1)] flex flex-col justify-between relative group/parent-guide">
        
        <div>
          <h4 className="font-display font-black text-slate-800 text-lg flex items-center gap-1.5 mb-2 relative group/guide-title select-none cursor-help">
            💡 What is RGB? (For Kids!)
            
            {/* Guide Hover Tooltip */}
            <div className="absolute -top-8 left-0 opacity-0 group-hover/guide-title:opacity-100 translate-y-1 group-hover/guide-title:translate-y-0 transition-all duration-200 pointer-events-none bg-slate-900 text-white text-[9.5px] font-black px-2 py-1 rounded-lg shadow z-30 whitespace-nowrap">
              🤓 Parents & educators science facts guide!
            </div>
          </h4>
          
          <div className="text-xs font-bold text-slate-600 leading-relaxed space-y-2">
            <p className="select-none">
              Your phone or TV screen is made of millions of tiny microscopic light bulbs! 
              These bulbs only shine in <span className="text-red-500 font-extrabold">RED</span>, 
              {' '}<span className="text-emerald-500 font-extrabold">GREEN</span>, and{' '}
              <span className="text-blue-500 font-extrabold">BLUE</span>.
            </p>
            <p className="bg-amber-50 p-2.5 rounded-xl border border-amber-200 text-amber-800 relative group/multiplier">
              🌈 By turning them high or low (from <span className="font-mono bg-white border px-1 rounded text-red-500 font-black">0</span> to <span className="font-mono bg-white border px-1 rounded text-blue-500 font-black">255</span>), 
              the screen mixes these three magic lights to render any color on the planet!
              
              {/* Tooltip on the yellow callout block */}
              <span className="absolute -bottom-8 left-2 opacity-0 group-hover/multiplier:opacity-100 translate-y-1 group-hover/multiplier:translate-y-0 transition-all duration-200 pointer-events-none bg-slate-900 text-white text-[9px] font-black px-2 py-1 rounded-lg shadow z-30 whitespace-nowrap">
                🎨 Standard screen color spectrum is 256 steps wide!
              </span>
            </p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t-2 border-dashed border-slate-100 text-[11px] font-extrabold text-slate-500 flex gap-2 items-center">
          <Info className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="select-none">
            Red Triangle (R:255), Green Circle (G:255), and Blue Square (B:255) are our RGB building blocks!
          </span>
        </div>

      </div>

    </div>
  );
}

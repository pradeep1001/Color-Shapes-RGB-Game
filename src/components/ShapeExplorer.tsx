import React from 'react';
import { motion } from 'motion/react';
import { ShapeConfig, ShapeType } from '../types';

interface ShapeExplorerProps {
  shapes: ShapeConfig[];
  onShapeClick: (sh: ShapeType, event: React.MouseEvent<HTMLDivElement>) => void;
  activeShape: ShapeType | null;
}

export default function ShapeExplorer({
  shapes,
  onShapeClick,
  activeShape,
}: ShapeExplorerProps) {
  return (
    <div className="w-full max-w-2xl mx-auto my-6 px-4">
      {/* Floating Instructions Banner */}
      <div className="text-center mb-6">
        <span className="inline-block bg-white border-2 border-slate-700 font-sans font-black text-sm text-slate-700 px-4 py-1.5 rounded-full shadow-[3px_3px_0px_0px_rgba(51,65,85,1)]">
          👇 Tap any magical shape below!
        </span>
      </div>

      {/* Grid of shapes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 justify-items-center">
        {shapes.map((shape) => {
          const isActive = activeShape === shape.type;

          return (
            <motion.div
              id={`shape-card-${shape.type}`}
              key={shape.type}
              onClick={(e) => onShapeClick(shape.type, e)}
              variants={{
                inactive: {
                  scale: 1,
                  y: 0,
                  boxShadow: '6px 6px 0px 0px rgba(51,65,85,1)',
                  borderColor: '#334155',
                },
                active: {
                  scale: 1.06,
                  y: -5,
                  boxShadow: '8px 8px 0px 0px rgba(239,68,68,1)', // Red outline glow glow style
                  borderColor: shape.type === 'triangle' ? '#ef4444' : shape.type === 'circle' ? '#10b981' : '#3b82f6',
                },
                hover: {
                  scale: 1.06,
                  y: -8,
                  boxShadow: '10px 10px 0px 0px rgba(51,65,85,1)',
                  borderColor: '#334155',
                }
              }}
              initial="inactive"
              animate={isActive ? "active" : "inactive"}
              whileHover="hover"
              whileTap={{ scale: 0.94, y: 2 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 16,
              }}
              className={`w-44 h-48 rounded-3xl border-4 bg-white p-4 flex flex-col justify-between items-center cursor-pointer select-none relative group ${shape.glowClass} ${
                isActive ? 'ring-4 ring-offset-4 ring-indigo-400' : ''
              }`}
            >
              {/* Cute Kid-Friendly Hover Tooltip */}
              <div 
                className="absolute inset-x-3 -top-11 z-25 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-1 group-hover:translate-y-0 bg-slate-900 border border-slate-700 text-white rounded-xl px-2 py-1 text-[10px] font-bold leading-normal shadow-lg text-center select-none"
              >
                {shape.type === 'triangle' && "🔺 3 sharp corners! Tap to analyze pure RED!"}
                {shape.type === 'circle' && "🟢 Perfectly round! Tap to analyze G=255!"}
                {shape.type === 'square' && "🟦 4 equal corners! Tap to analyze pure BLUE!"}
                
                {/* Visual bottom pointer arrow */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-t-4 border-t-slate-900 border-x-4 border-x-transparent" />
              </div>

              {/* Giant Clickable Shape Item */}
              <div className="w-28 h-28 flex items-center justify-center relative">
                {shape.type === 'triangle' && (
                  <motion.svg
                    variants={{
                      inactive: { scale: 1, rotate: 0, y: 0 },
                      active: {
                        scale: [1, 1.25, 0.95, 1.12, 1],
                        rotate: [0, -12, 12, -6, 0],
                        transition: { duration: 0.55 }
                      },
                      hover: {
                        y: [0, -6, 0],
                        rotate: [0, -5, 5, 0],
                        transition: {
                          y: { repeat: Infinity, duration: 1.2, ease: "easeInOut" },
                          rotate: { repeat: Infinity, duration: 1.4, ease: "easeInOut" }
                        }
                      }
                    }}
                    width="100"
                    height="100"
                    viewBox="0 0 100 100"
                    className="filter drop-shadow-sm"
                  >
                    {/* Outer thick-contoured high-contrast triangle shape */}
                    <polygon
                      points="50,10 10,85 90,85"
                      fill="#ef4444" /* Red 500 */
                      stroke="#451a03" /* Thick deep brown outline */
                      strokeWidth="6.5"
                      strokeLinejoin="round"
                    />
                    
                    {/* Inner glossy highlight contour */}
                    <polygon
                      points="50,18 20,80 80,80"
                      fill="#f87171" /* Red 400 highlight */
                      opacity="0.3"
                    />

                    {/* Cheek pink blush circles */}
                    <circle cx="36" cy="62" r="5" fill="#fca5a5" />
                    <circle cx="64" cy="62" r="5" fill="#fca5a5" />

                    {/* Big giant cartoon Kawaii eyes */}
                    <circle cx="38" cy="52" r="6" fill="#1e293b" />
                    <circle cx="62" cy="52" r="6" fill="#1e293b" />
                    <circle cx="36" cy="50" r="1.8" fill="white" />
                    <circle cx="60" cy="50" r="1.8" fill="white" />

                    {/* Smiling cute open mouth */}
                    <path
                      d="M 44,60 Q 50,68 56,60 Z"
                      fill="#991b1b"
                      stroke="#1e293b"
                      strokeWidth="2"
                    />
                  </motion.svg>
                )}

                {shape.type === 'circle' && (
                  <motion.svg
                    variants={{
                      inactive: { scale: 1, y: 0 },
                      active: {
                        scale: [1, 1.3, 0.9, 1.15, 1],
                        y: [0, -12, 4, -2, 0],
                        transition: { duration: 0.55 }
                      },
                      hover: {
                        scaleY: [1, 0.88, 1.08, 0.94, 1],
                        scaleX: [1, 1.12, 0.92, 1.06, 1],
                        transition: {
                          repeat: Infinity,
                          duration: 1.2,
                          ease: "easeInOut"
                        }
                      }
                    }}
                    width="90"
                    height="90"
                    viewBox="0 0 100 100"
                    className="filter drop-shadow-sm"
                  >
                    {/* Outer thick green circle shape */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="#22c55e" /* Green 500 */
                      stroke="#064e3b" /* Thick deep forest border */
                      strokeWidth="6.5"
                    />

                    {/* Cute glossy bubble shine reflection */}
                    <circle cx="33" cy="33" r="10" fill="white" opacity="0.25" />

                    {/* Kawaii blush */}
                    <circle cx="32" cy="58" r="5" fill="#bef264" />
                    <circle cx="68" cy="58" r="5" fill="#bef264" />

                    {/* Happy laughing wink/eyes */}
                    {/* Left eye: happy curve */}
                    <path
                      d="M 26,50 Q 32,45 38,50"
                      stroke="#064e3b"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                    />
                    {/* Right eye: happy curve */}
                    <path
                      d="M 62,50 Q 68,45 74,50"
                      stroke="#064e3b"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                    />

                    {/* Happy tongue-out mouth */}
                    <path
                      d="M 43,58 Q 50,68 57,58"
                      stroke="#064e3b"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </motion.svg>
                )}

                {shape.type === 'square' && (
                  <motion.svg
                    variants={{
                      inactive: { scale: 1, rotate: 0, x: 0 },
                      active: {
                        scale: [1, 1.2, 0.95, 1.1, 1],
                        rotate: [0, 90, -10, 5, 0],
                        transition: { duration: 0.55 }
                      },
                      hover: {
                        x: [0, -3, 3, -3, 3, 0],
                        rotate: [0, -3, 3, -3, 3, 0],
                        transition: {
                          repeat: Infinity,
                          duration: 1.4,
                          ease: "easeInOut"
                        }
                      }
                    }}
                    width="90"
                    height="90"
                    viewBox="0 0 100 100"
                    className="filter drop-shadow-sm"
                  >
                    {/* Outer thick Blue Square shape */}
                    <rect
                      x="10"
                      y="10"
                      width="80"
                      height="80"
                      rx="18"
                      fill="#3b82f6" /* Blue 500 */
                      stroke="#172554" /* Thick deep blue border */
                      strokeWidth="6.5"
                    />

                    {/* Gloss highlight */}
                    <rect x="18" y="18" width="64" height="30" rx="8" fill="white" opacity="0.15" />

                    {/* Orange pink blush */}
                    <circle cx="28" cy="60" r="5" fill="#93c5fd" />
                    <circle cx="72" cy="60" r="5" fill="#93c5fd" />

                    {/* Cute big curious eyes */}
                    <ellipse cx="32" cy="46" rx="5" ry="7" fill="#172554" />
                    <ellipse cx="68" cy="46" rx="5" ry="7" fill="#172554" />
                    {/* Eye shines */}
                    <circle cx="30" cy="43" r="1.5" fill="white" />
                    <circle cx="66" cy="43" r="1.5" fill="white" />

                    {/* Happy open smile */}
                    <path
                      d="M 42,56 Q 50,64 58,56 Z"
                      fill="#1e40af"
                      stroke="#172554"
                      strokeWidth="2"
                    />
                  </motion.svg>
                )}
              </div>

              {/* Title & Info Badge under Shape */}
              <div className="text-center w-full mt-2">
                <span className={`block font-display font-black text-sm capitalize ${shape.colorClass}`}>
                  {shape.colorName} {shape.name}
                </span>
                
                {/* Micro capsule with R/G/B summary values */}
                <div className="inline-flex gap-1 mt-1 px-2.5 py-0.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-full text-[10px] text-slate-600 font-bold font-mono transition-colors">
                  <span>R:{shape.rgb.r}</span>
                  <span>G:{shape.rgb.g}</span>
                  <span>B:{shape.rgb.b}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

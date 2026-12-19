import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { ChemicalElement } from '../data/elements';

interface BohrModelProps {
  element: ChemicalElement;
  accentColor: string;
}

const SHELL_NAMES = ['K', 'L', 'M', 'N'];

export function BohrModel({ element, accentColor }: BohrModelProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const cx = 150;
  const cy = 150;
  const baseRadius = 42;
  const stepRadius = 26;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[260px] aspect-square">
        <svg
          viewBox="0 0 300 300"
          className="w-full h-full select-none"
          role="img"
          aria-label={`Mô hình nguyên tử Bohr của ${element.iupacName} với ${element.shells.length} lớp electron: ${element.shells.join(', ')}`}
        >
          {/* Subtle orbital rings */}
          {element.shells.map((_, shellIdx) => {
            const radius = baseRadius + shellIdx * stepRadius;
            return (
              <circle
                key={`ring-${shellIdx}`}
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke="#D8D4CC"
                strokeWidth="1.5"
                strokeDasharray={shellIdx === element.shells.length - 1 ? undefined : '4 4'}
              />
            );
          })}

          {/* Orbiting electrons */}
          {element.shells.map((electronCount, shellIdx) => {
            const radius = baseRadius + shellIdx * stepRadius;
            const duration = 10 + shellIdx * 5;
            const dirClass = shellIdx % 2 === 0 ? 'orbit-cw' : 'orbit-ccw';
            return (
              <g
                key={`shell-${shellIdx}`}
                className={isPlaying ? dirClass : undefined}
                style={{
                  animationDuration: `${duration}s`,
                  transformOrigin: `${cx}px ${cy}px`,
                }}
              >
                {Array.from({ length: electronCount }, (_, eIdx) => {
                  const angle = (2 * Math.PI * eIdx) / electronCount - Math.PI / 2;
                  const ex = cx + radius * Math.cos(angle);
                  const ey = cy + radius * Math.sin(angle);
                  const isOuter = shellIdx === element.shells.length - 1;
                  return (
                    <g key={`e-${shellIdx}-${eIdx}`}>
                      <circle
                        cx={ex}
                        cy={ey}
                        r={isOuter ? 6.5 : 5}
                        fill={isOuter ? accentColor : '#3E434C'}
                        stroke="#FFFFFF"
                        strokeWidth="1.8"
                      />
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* Nucleus */}
          <circle cx={cx} cy={cy} r={22} fill={accentColor} />
          <circle cx={cx} cy={cy} r={19} fill="none" stroke="rgba(255,255,255,0.32)" strokeWidth="1.2" />
          <text
            x={cx}
            y={cy + 5}
            textAnchor="middle"
            fill="#FFFFFF"
            className="font-mono-num"
            fontSize="14"
            fontWeight="600"
          >
            +{element.z}
          </text>
        </svg>

        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          className="absolute bottom-1 right-1 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#1B1D21] bg-white/95 border border-[#DDD9D1] rounded-md hover:bg-[#F5F4F0] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A4B6B]"
          aria-label={isPlaying ? 'Tạm dừng mô hình electron' : 'Chạy mô hình electron'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span className="whitespace-nowrap">{isPlaying ? 'Dừng' : 'Quay'}</span>
        </button>
      </div>

      {/* Clean unboxed shell readout */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#5A5F68] tabular-nums">
        {element.shells.map((count, idx) => (
          <span key={idx} className="inline-flex items-center gap-1">
            <span className="font-semibold text-[#1B1D21]">Lớp {SHELL_NAMES[idx]}:</span>
            <span className="font-mono-num">{count}e</span>
            {idx < element.shells.length - 1 && (
              <span aria-hidden="true" className="ml-2 text-[#C8C3B9]">
                ·
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

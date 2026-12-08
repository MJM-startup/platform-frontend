import React from "react";

export default function AppBackground() {
  return (
    <div
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
      style={{
        background: `radial-gradient(circle at 38% 35%, rgba(24, 92, 168, 0.34) 0%, rgba(10, 25, 47, 0.08) 45%, transparent 70%),
          radial-gradient(circle at 82% 28%, rgba(29, 120, 210, 0.25) 0%, transparent 52%),
          linear-gradient(180deg, #050C17 0%, #081526 52%, #040A14 100%)
        ,`,
      }}
    >
      <div
        className="absolute bottom-[4%] left-[38%] -translate-x-1/2 w-[520px] h-[160px] rounded-full blur-[75px]"
        style={{ background: "rgba(56, 189, 248, 0.26)" }}
      />

      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="silkSheet1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.02" />
            <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#1D4ED8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="silkSheet2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.02" />
            <stop offset="45%" stopColor="#7DD3FC" stopOpacity="0.24" />
            <stop offset="75%" stopColor="#2563EB" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="brightEdge1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="28%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="46%" stopColor="#E0F2FE" stopOpacity="0.95" />
            <stop offset="68%" stopColor="#38BDF8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="brightEdge2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0" />
            <stop offset="35%" stopColor="#BAE6FD" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.4" />
            <stop offset="88%" stopColor="#7DD3FC" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <filter id="auroraGlow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="5" result="wideBlur" />
            <feGaussianBlur stdDeviation="1.5" result="tightBlur" />
            <feMerge>
              <feMergeNode in="wideBlur" />
              <feMergeNode in="tightBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g>
          <path
            d="M -80 560 C 260 470, 520 770, 890 665 C 1180 580, 1340 620, 1520 570 L 1520 645 C 1320 695, 1140 665, 860 735 C 490 825, 240 565, -80 630 Z"
            fill="url(#silkSheet1)"
          />
          <path
            d="M -80 560 C 260 470, 520 770, 890 665 C 1180 580, 1340 620, 1520 570"
            fill="none"
            stroke="url(#brightEdge1)"
            strokeWidth="2.4"
            filter="url(#auroraGlow)"
          />
        </g>

        <g>
          <path
            d="M -80 715 C 210 785, 410 615, 760 675 C 1080 730, 1290 610, 1520 660 L 1520 735 C 1280 695, 1060 795, 740 740 C 390 680, 190 835, -80 775 Z"
            fill="url(#silkSheet2)"
          />
          <path
            d="M -80 715 C 210 785, 410 615, 760 675 C 1080 730, 1290 610, 1520 660"
            fill="none"
            stroke="url(#brightEdge2)"
            strokeWidth="2.6"
            filter="url(#auroraGlow)"
          />
        </g>
        <path
          d="M -80 665 C 290 595, 560 785, 950 690 C 1210 625, 1370 675, 1520 650"
          fill="none"
          stroke="url(#brightEdge1)"
          strokeWidth="1.3"
          opacity="0.65"
        />
      </svg>
    </div>
  );
}

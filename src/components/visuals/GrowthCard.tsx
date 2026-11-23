"use client";

import { motion } from "framer-motion";

/** Decorative glass card with a self-drawing growth line. No numbers — purely illustrative. */
export default function GrowthCard({ play = true }: { play?: boolean }) {
  return (
    <div className="w-56 animate-float rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md [animation-delay:-1.5s]">
      <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.2em] text-white/70">
        <span>Ideas → Growth</span>
        <span className="text-electric-soft">↗</span>
      </div>
      <svg viewBox="0 0 200 70" className="mt-3 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="gc-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#5b80ff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#5b80ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[17, 35, 52].map((y) => (
          <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="white" strokeOpacity="0.08" />
        ))}
        <motion.path
          d="M0,62 C25,60 35,50 55,48 C75,46 85,54 105,40 C125,26 140,32 160,18 C175,8 188,10 200,4 L200,70 L0,70 Z"
          fill="url(#gc-fill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: play ? 1 : 0 }}
          transition={{ delay: 2, duration: 1 }}
        />
        <motion.path
          d="M0,62 C25,60 35,50 55,48 C75,46 85,54 105,40 C125,26 140,32 160,18 C175,8 188,10 200,4"
          fill="none"
          stroke="#a9bcff"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: play ? 1 : 0 }}
          transition={{ delay: 1.5, duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.circle
          cx="200"
          cy="4"
          r="4"
          fill="#fff"
          initial={{ scale: 0 }}
          animate={{ scale: play ? 1 : 0 }}
          transition={{ delay: 2.9, type: "spring" }}
        />
      </svg>
    </div>
  );
}

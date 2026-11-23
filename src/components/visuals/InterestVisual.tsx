"use client";

import { motion } from "framer-motion";
import type { InterestVisualKey } from "@/content/profile";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5 } as const;
const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" as const });

/** One small animated line illustration per career interest. Decorative only. */
export default function InterestVisual({ kind, className = "" }: { kind: InterestVisualKey; className?: string }) {
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden="true">
      {kind === "brand" && (
        <g>
          {[90, 64, 38].map((r, i) => (
            <motion.circle key={r} cx="120" cy="120" r={r} {...stroke} strokeOpacity={0.25 + i * 0.25}
              animate={{ scale: [1, 1.06, 1] }} style={{ originX: "120px", originY: "120px" }} transition={loop(3, i * 0.3)} />
          ))}
          <circle cx="120" cy="120" r="16" fill="currentColor" />
          <motion.g animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} style={{ originX: "120px", originY: "120px" }}>
            <circle cx="210" cy="120" r="6" fill="#5b80ff" />
          </motion.g>
        </g>
      )}
      {kind === "product" && (
        <g>
          <motion.g animate={{ y: [0, -8, 0] }} transition={loop(3)}>
            <path d="M120 50 L185 85 L185 155 L120 190 L55 155 L55 85 Z" {...stroke} />
            <path d="M55 85 L120 120 L185 85 M120 120 L120 190" {...stroke} strokeOpacity={0.6} />
          </motion.g>
          {[0, 1, 2].map((i) => (
            <motion.circle key={i} cx="120" cy="120" r="100" {...stroke} stroke="#5b80ff"
              initial={{ scale: 0.3, opacity: 0.8 }} animate={{ scale: 1.1, opacity: 0 }}
              style={{ originX: "120px", originY: "120px" }} transition={{ duration: 3, delay: i, repeat: Infinity, ease: "easeOut" }} />
          ))}
        </g>
      )}
      {kind === "bizdev" && (
        <g>
          <path d="M30 200 H80 V160 H130 V120 H180 V80 H215" {...stroke} strokeOpacity={0.35} />
          <motion.path d="M30 190 C80 185 110 150 140 120 S190 60 215 45" {...stroke} stroke="#5b80ff" strokeWidth={2.5}
            initial={{ pathLength: 0 }} animate={{ pathLength: [0, 1, 1] }} transition={{ duration: 3, repeat: Infinity, times: [0, 0.7, 1] }} />
          <motion.path d="M200 40 L218 44 L212 62" {...stroke} stroke="#5b80ff" strokeWidth={2.5}
            animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 3, repeat: Infinity, times: [0, 0.6, 0.7, 1] }} />
        </g>
      )}
      {kind === "partnerships" && (
        <g>
          <motion.circle cy="120" r="58" {...stroke} animate={{ cx: [78, 98, 78] }} transition={loop(3.5)} />
          <motion.circle cy="120" r="58" {...stroke} stroke="#5b80ff" animate={{ cx: [162, 142, 162] }} transition={loop(3.5)} />
          <motion.circle cx="120" cy="120" r="7" fill="currentColor" animate={{ scale: [0.6, 1.3, 0.6] }}
            style={{ originX: "120px", originY: "120px" }} transition={loop(3.5)} />
        </g>
      )}
      {kind === "crm" && (
        <g>
          {Array.from({ length: 6 }, (_, i) => {
            const a = (i / 6) * Math.PI * 2;
            const x = 120 + Math.cos(a) * 82;
            const y = 120 + Math.sin(a) * 82;
            return (
              <g key={i}>
                <motion.line x1="120" y1="120" x2={x} y2={y} {...stroke} strokeOpacity={0.4}
                  animate={{ strokeOpacity: [0.15, 0.8, 0.15] }} transition={loop(2.4, i * 0.4)} />
                <circle cx={x} cy={y} r="9" {...stroke} />
              </g>
            );
          })}
          <circle cx="120" cy="120" r="20" fill="#5b80ff" />
        </g>
      )}
      {kind === "strategy" && (
        <g>
          {Array.from({ length: 5 }, (_, r) =>
            Array.from({ length: 5 }, (_, c) => (
              <circle key={`${r}-${c}`} cx={40 + c * 40} cy={40 + r * 40} r="2.5" fill="currentColor" fillOpacity={0.35} />
            )),
          )}
          <motion.path d="M40 200 L80 200 L80 120 L160 120 L160 80 L200 40" {...stroke} stroke="#5b80ff" strokeWidth={2.5}
            initial={{ pathLength: 0 }} animate={{ pathLength: [0, 1, 1] }} transition={{ duration: 3.2, repeat: Infinity, times: [0, 0.75, 1] }} />
          <circle cx="200" cy="40" r="14" {...stroke} />
          <circle cx="200" cy="40" r="5" fill="currentColor" />
        </g>
      )}
    </svg>
  );
}

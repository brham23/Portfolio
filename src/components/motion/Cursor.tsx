"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * A small dot with a trailing ring that grows over links and buttons.
 * Only enabled for a fine pointer (mouse/trackpad) and when the visitor has not asked for reduced motion.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 });

  useEffect(() => {
    const mq = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");
    let px = -1;
    let py = -1;
    const inspect = (el: Element | null) => {
      const target = el?.closest<HTMLElement>("a, button, [data-cursor]");
      setHovering(!!target);
      setLabel(target?.dataset.cursor ?? null);
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      x.set(px);
      y.set(py);
      setVisible(true);
      inspect(e.target as Element | null);
    };
    // Content moves under a still pointer while scrolling, so re-check what it is over.
    const onScroll = () => px >= 0 && inspect(document.elementFromPoint(px, py));
    const onLeave = () => setVisible(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className={`pointer-events-none fixed inset-0 z-[200] transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}>
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute top-0 left-0"
      >
        <motion.div
          animate={{ width: label ? 80 : hovering ? 56 : 34, height: label ? 80 : hovering ? 56 : 34 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border mix-blend-difference ${
            label ? "border-transparent bg-white" : "border-white/70"
          }`}
        >
          {label && <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-black">{label}</span>}
        </motion.div>
      </motion.div>
      <motion.div style={{ x, y }} className="absolute top-0 left-0">
        <div className={`size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference transition-opacity ${label ? "opacity-0" : ""}`} />
      </motion.div>
    </div>
  );
}

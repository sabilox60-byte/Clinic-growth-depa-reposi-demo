"use client";

import { useState, useEffect } from "react";

interface StaggerTextProps {
  text: string;
  baseDelay?: number;
  perWord?: number;
  className?: string;
}

export default function StaggerText({
  text,
  baseDelay = 0,
  perWord = 70,
  className = "",
}: StaggerTextProps) {
  const words = text.split(" ");
  const [visible, setVisible] = useState<boolean[]>(() => words.map(() => false));

  useEffect(() => {
    if (typeof document !== "undefined" && document.hidden) {
      setVisible(words.map(() => true));
      return;
    }
    const timers = words.map((_, i) =>
      setTimeout(() => {
        setVisible((v) => {
          const n = [...v];
          n[i] = true;
          return n;
        });
      }, baseDelay + i * perWord)
    );
    const safety = setTimeout(() => setVisible(words.map(() => true)), 2200);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(safety);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i}>
          <span
            className="stagger-word"
            style={{
              opacity: visible[i] ? 1 : 0,
              transform: visible[i] ? "translateY(0)" : "translateY(8px)",
            }}
          >
            {w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

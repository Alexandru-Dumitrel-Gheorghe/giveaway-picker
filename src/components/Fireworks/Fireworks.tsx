// components/Fireworks.tsx
"use client";
import { useEffect, useState } from "react";
import styles from "./Fireworks.module.css";

interface FireworksProps {
  active: boolean;
}

export default function Fireworks({ active }: FireworksProps) {
  const [fireworks, setFireworks] = useState<
    Array<{
      id: number;
      left: number;
      top: number;
      delay: number;
      color: string;
    }>
  >([]);

  useEffect(() => {
    if (active) {
      const colors = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];
      const newFireworks = Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: Math.random() * 80 + 10, // 10% - 90%
        top: Math.random() * 50 + 10, // 10% - 60%
        delay: i * 300, // Se declanșează la intervale
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
      setFireworks(newFireworks);

      const timer = setTimeout(() => {
        setFireworks([]);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [active]);

  if (!active) return null;

  return (
    <div className={styles.fireworks}>
      {fireworks.map((firework) => (
        <div
          key={firework.id}
          className={styles.firework}
          style={{
            left: `${firework.left}%`,
            top: `${firework.top}%`,
            animationDelay: `${firework.delay}ms`,
            color: firework.color,
          }}
        >
          <div className={styles.explosion}></div>
        </div>
      ))}
    </div>
  );
}

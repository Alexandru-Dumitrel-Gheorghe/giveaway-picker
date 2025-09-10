// components/Confetti.tsx
"use client";
import { useEffect, useState } from "react";
import styles from "./Confetti.module.css";

interface ConfettiProps {
  active: boolean;
}

export default function Confetti({ active }: ConfettiProps) {
  const [pieces, setPieces] = useState<
    Array<{
      id: number;
      left: number;
      animationDelay: number;
      color: string;
      size: number;
    }>
  >([]);

  useEffect(() => {
    if (active) {
      const colors = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];
      const newPieces = Array.from({ length: 150 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        animationDelay: Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 10 + 5,
      }));
      setPieces(newPieces);

      // Șterge confetti după 3 secunde
      const timer = setTimeout(() => {
        setPieces([]);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [active]);

  if (!active) return null;

  return (
    <div className={styles.confetti}>
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className={styles.confettiPiece}
          style={{
            left: `${piece.left}%`,
            background: piece.color,
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            animationDelay: `${piece.animationDelay}s`,
          }}
        />
      ))}
    </div>
  );
}

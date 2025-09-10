// components/Popup/Popup.tsx
"use client";
import { useEffect, useState } from "react";
import styles from "./Popup.module.css";

interface PopupProps {
  dict: Record<string, string>;
  isOpen: boolean;
  onClose: () => void;
  winner: string;
  onDrawAgain: () => void;
  countdown: number;
  loadingProgress: number;
  isProcessing: boolean;
}

export default function Popup({
  dict,
  isOpen,
  onClose,
  winner,
  onDrawAgain,
  countdown,
  loadingProgress,
  isProcessing,
}: PopupProps) {
  const [showContent, setShowContent] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setShowContent(true), 100);
      return () => clearTimeout(timer);
    } else {
      setShowContent(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (copied) {
      const t = setTimeout(() => setCopied(false), 1200);
      return () => clearTimeout(t);
    }
  }, [copied]);

  if (!isOpen) return null;

  return (
    <div className={`${styles.popupOverlay} ${isOpen ? styles.visible : ""}`}>
      <div className={`${styles.popup} ${showContent ? styles.visible : ""}`}>
        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label={dict.popup_close}
          title={dict.popup_close}
        >
          &times;
        </button>

        {!winner ? (
          <div className={styles.processing}>
            <div className={styles.processingHeader}>
              <h2>{dict.popup_intro}</h2>
              <p>{dict.popup_selecting}</p>
            </div>

            <div className={styles.countdown}>
              {countdown > 0 ? countdown : ""}
            </div>

            <div className={styles.progressContainer} aria-label="progress">
              <div
                className={styles.progressBar}
                style={{ width: `${loadingProgress}%` }}
              />
            </div>

            <p className={styles.processingText}>
              {countdown > 0
                ? `${dict.popup_intro} ${countdown}…`
                : dict.popup_processing_hint}
            </p>
          </div>
        ) : (
          <div className={styles.result}>
            <div className={styles.resultHeader}>
              <h2>{dict.popup_congrats}</h2>
              <p>{dict.popup_winner_label}:</p>
            </div>

            <div className={styles.winner}>{winner}</div>

            <div className={styles.actions}>
              <button className={styles.secondaryButton} onClick={onClose}>
                {dict.popup_close}
              </button>

              <button
                className={styles.primaryButton}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(winner);
                    setCopied(true);
                  } catch {}
                }}
                aria-live="polite"
              >
                {copied ? "✅" : ""} {dict.popup_copy}
              </button>

              <button
                className={styles.primaryButton}
                onClick={onDrawAgain}
                disabled={isProcessing}
              >
                {dict.popup_draw_again}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

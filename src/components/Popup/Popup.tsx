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
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      const timer = setTimeout(() => setShowContent(true), 100);
      return () => clearTimeout(timer);
    } else {
      setShowContent(false);
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (copied) {
      const t = setTimeout(() => setCopied(false), 1500);
      return () => clearTimeout(t);
    }
  }, [copied]);

  if (!isVisible) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className={`${styles.popupOverlay} ${isOpen ? styles.visible : ""}`}
      onClick={handleOverlayClick}
    >
      <div className={`${styles.popup} ${showContent ? styles.visible : ""}`}>
        <div className={styles.popupContent}>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label={dict.popup_close || "Închide"}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {!winner ? (
            <div className={styles.processing}>
              <div className={styles.processingVisual}>
                <div className={styles.spinnerContainer}>
                  <div className={styles.spinner}></div>
                  <div className={styles.spinnerInner}></div>
                </div>
                <div className={styles.countdownCircle}>
                  <div className={styles.countdownNumber}>
                    {countdown > 0 ? countdown : ""}
                  </div>
                  <svg className={styles.countdownSvg} viewBox="0 0 100 100">
                    <circle
                      className={styles.countdownCircleBg}
                      cx="50"
                      cy="50"
                      r="45"
                    ></circle>
                    <circle
                      className={styles.countdownCircleProgress}
                      cx="50"
                      cy="50"
                      r="45"
                      style={{
                        strokeDashoffset: 283 - (283 * loadingProgress) / 100,
                        strokeDasharray: 283,
                      }}
                    ></circle>
                  </svg>
                </div>
              </div>

              <div className={styles.processingContent}>
                <h2 className={styles.processingTitle}>
                  {dict.popup_intro || "Selectare în curs"}
                </h2>
                <p className={styles.processingSubtitle}>
                  {countdown > 0
                    ? `${dict.popup_selecting || "Se selectează"} ${countdown}…`
                    : dict.popup_processing_hint || "Procesarea finală..."}
                </p>

                <div className={styles.progressContainer}>
                  <div className={styles.progressLabel}>
                    <span>Progres: {loadingProgress}%</span>
                  </div>
                  <div className={styles.progressBar}>
                    <div
                      className={styles.progressFill}
                      style={{ width: `${loadingProgress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.result}>
              <div className={styles.resultVisual}>
                <div className={styles.trophyContainer}>
                  <div className={styles.trophy}>
                    <svg
                      width="80"
                      height="80"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.5 3H17.5M12 3V8M12 8C15.3137 8 18 10.6863 18 14V15.5C18 16.8807 16.8807 18 15.5 18H8.5C7.11929 18 6 16.8807 6 15.5V14C6 10.6863 8.68629 8 12 8Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M12 18V21M8 21H16"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className={styles.confetti}>
                    {[...Array(12)].map((_, i) => (
                      <div
                        key={i}
                        className={styles.confettiPiece}
                        style={
                          {
                            "--rotation": `${i * 30}deg`,
                            "--delay": `${i * 0.1}s`,
                          } as React.CSSProperties
                        }
                      ></div>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.resultContent}>
                <h2 className={styles.resultTitle}>
                  {dict.popup_congrats || "Felicitări!"}
                </h2>
                <p className={styles.resultSubtitle}>
                  {dict.popup_winner_label || "Câștigătorul este"}:
                </p>

                <div className={styles.winnerContainer}>
                  <div className={styles.winnerName}>{winner}</div>
                  <div className={styles.winnerBadge}>🏆 WINNER</div>
                </div>

                <div className={styles.actions}>
                  <button
                    className={styles.actionButtonSecondary}
                    onClick={onClose}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6 18L18 6M6 6L18 18"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {dict.popup_close || "Închide"}
                  </button>

                  <button
                    className={styles.actionButton}
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(winner);
                        setCopied(true);
                      } catch {}
                    }}
                  >
                    {copied ? (
                      <>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M5 13L9 17L19 7"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Copiat!
                      </>
                    ) : (
                      <>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M16 8V5C16 4.46957 15.7893 3.96086 15.4142 3.58579C15.0391 3.21071 14.5304 3 14 3H5C4.46957 3 3.96086 3.21071 3.58579 3.58579C3.21071 3.96086 3 4.46957 3 5V14C3 14.5304 3.21071 15.0391 3.58579 15.4142C3.96086 15.7893 4.46957 16 5 16H8"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M8 8H21V21H8V8Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {dict.popup_copy || "Copiază"}
                      </>
                    )}
                  </button>

                  <button
                    className={styles.actionButtonPrimary}
                    onClick={onDrawAgain}
                    disabled={isProcessing}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C15.3019 3 18.1885 4.77814 19.7545 7.42906"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M21 3V7H17"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {dict.popup_draw_again || "Selectează din nou"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

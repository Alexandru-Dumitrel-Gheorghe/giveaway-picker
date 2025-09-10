// components/Picker/Picker.tsx
"use client";
import { useEffect, useState, useRef, useCallback } from "react";
import styles from "./Picker.module.css";
import Popup from "../Popup/Popup";
import Confetti from "../Confetti/Confetti";
import Fireworks from "../Fireworks/Fireworks";

export default function Picker({
  dict,
  names,
  setNames,
  locale,
}: {
  dict: Record<string, string>;
  names: string;
  setNames: (v: string) => void;
  locale: string;
}) {
  const [activeTab, setActiveTab] = useState<"manual" | "file">("manual");
  const [winner, setWinner] = useState<string>("");
  const [history, setHistory] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [cleanNames, setCleanNames] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const uploadLabelRef = useRef<HTMLLabelElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem("winnerHistory");
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Error loading history from localStorage", e);
      }
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem("winnerHistory", JSON.stringify(history));
    }
  }, [history]);

  // Clean and deduplicate names with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      const nameArray = names
        .split(/[\n,]+/)
        .map((name) => name.trim().replace(/\s+/g, " "))
        .filter((name) => name.length > 0);

      const uniqueNames = Array.from(new Set(nameArray));
      setCleanNames(uniqueNames.join("\n"));
    }, 300);

    return () => clearTimeout(timer);
  }, [names]);

  const count = cleanNames.split("\n").filter((s) => s.trim()).length;

  // Sound effect
  useEffect(() => {
    audioRef.current = new Audio("/sounds/celebration-sound.mp3");
    audioRef.current.volume = 0.6;
  }, []);

  const playSound = useCallback(() => {
    if (soundEnabled && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  }, [soundEnabled]);

  // Drag and drop handlers
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  }, []);

  const handleFile = (file: File) => {
    if (
      file.type === "text/plain" ||
      file.type === "text/csv" ||
      file.name.endsWith(".txt") ||
      file.name.endsWith(".csv")
    ) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setNames(content);
        setActiveTab("manual");
      };
      reader.readAsText(file);
    } else {
      alert(dict.upload_error || "Please upload a valid text or CSV file.");
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const triggerFileInput = () => fileInputRef.current?.click();

  const extractNames = () =>
    cleanNames.split("\n").filter((n) => n.trim().length > 0);

  // Cryptographically secure random selection
  const getRandomWinner = (nameList: string[]) => {
    const randomValues = new Uint32Array(1);
    window.crypto.getRandomValues(randomValues);
    const randomIndex = randomValues[0] % nameList.length;
    return nameList[randomIndex];
  };

  const drawRandomWinner = () => {
    const nameList = extractNames();
    if (nameList.length === 0) return;

    setIsProcessing(true);
    setShowPopup(true);
    setCountdown(3);
    setLoadingProgress(0);

    // countdown
    const countdownInterval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownInterval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // progress
    const progressInterval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 5;
      });
    }, 150);

    // reveal winner
    setTimeout(() => {
      const finalWinner = getRandomWinner(nameList);
      const newHistory = [finalWinner, ...history.slice(0, 8)];
      setWinner(finalWinner);
      setHistory(newHistory);

      setShowConfetti(true);
      setShowFireworks(true);
      playSound();

      setTimeout(() => {
        setShowConfetti(false);
        setShowFireworks(false);
      }, 4000);

      setIsProcessing(false);
    }, 3000);
  };

  const closePopup = () => {
    setShowPopup(false);
    setWinner("");
  };

  const clearNames = () => {
    setNames("");
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const toggleSound = () => setSoundEnabled((p) => !p);

  const drawAgain = () => {
    setWinner("");
    setCountdown(3);
    setLoadingProgress(0);
    drawRandomWinner();
  };

  const copyList = () => {
    navigator.clipboard
      .writeText(cleanNames)
      .then(() => {
        alert(dict.copy_success || "List copied to clipboard!");
      })
      .catch(() => {
        alert(dict.copy_error || "Failed to copy list.");
      });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("winnerHistory");
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date);
  };

  return (
    <section className={styles.pickerSection} id="get-started">
      <div className={styles.picker}>
        <Confetti active={showConfetti} />
        <Fireworks active={showFireworks} />

        <button
          className={styles.soundToggle}
          onClick={toggleSound}
          aria-label={dict.sound_toggle_aria}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {soundEnabled ? (
              <path
                d="M14.5 3.5V20.5C14.5 21.5 13.5 22.5 12.5 22.5C11.5 22.5 10.5 21.5 10.5 20.5V3.5C10.5 2.5 11.5 1.5 12.5 1.5C13.5 1.5 14.5 2.5 14.5 3.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M17.5 7.5L7.5 17.5M7.5 7.5L17.5 17.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            <path
              d="M18.5 14.5C19.5 13.5 20.5 11.5 20.5 9.5C20.5 7.5 19.5 5.5 18.5 4.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4.5 14.5C3.5 13.5 2.5 11.5 2.5 9.5C2.5 7.5 3.5 5.5 4.5 4.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Random Picker</h2>
            <p className={styles.sectionSubtitle}>
              Instrument avansat pentru selecții aleatorii și extrageri
            </p>
          </div>

          <div className={styles.pickerGrid}>
            <div className={styles.inputCard}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>
                  {dict.hero_label || "Introduceți participanții"}
                </h3>
                <div className={styles.tooltip} role="tooltip">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 16V12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 8H12.01"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className={styles.tooltipText}>
                    {dict.tooltip_help ||
                      "Introduceți numele separare prin virgulă sau newline"}
                  </div>
                </div>
              </div>

              <div className={styles.tabs}>
                <button
                  className={`${styles.tab} ${
                    activeTab === "manual" ? styles.tabActive : ""
                  }`}
                  onClick={() => setActiveTab("manual")}
                  aria-pressed={activeTab === "manual"}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 16V12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 8H12.01"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {dict.tab_manual || "Manual"}
                </button>
                <button
                  className={`${styles.tab} ${
                    activeTab === "file" ? styles.tabActive : ""
                  }`}
                  onClick={() => setActiveTab("file")}
                  aria-pressed={activeTab === "file"}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V9L13 2Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M13 2V9H20"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {dict.tab_file || "Fișier"}
                </button>
              </div>

              {activeTab === "manual" ? (
                <div className={styles.inputContainer}>
                  <textarea
                    ref={textareaRef}
                    value={names}
                    onChange={(e) => setNames(e.target.value)}
                    placeholder={
                      dict.hero_placeholder || "Nume1, Nume2, Nume3..."
                    }
                    className={styles.textarea}
                    aria-label={dict.hero_label}
                  />
                  <div className={styles.textareaInfo}>
                    {dict.entries_info?.replace("{count}", count.toString()) ||
                      `${count} intrări găsite`}
                  </div>
                </div>
              ) : (
                <div className={styles.inputContainer}>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept=".txt,.csv"
                    className={styles.fileInput}
                  />
                  <label
                    ref={uploadLabelRef}
                    className={`${styles.uploadLabel} ${
                      isDragging ? styles.uploadLabelDragging : ""
                    }`}
                    onClick={triggerFileInput}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M13 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V9L13 2Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M13 2V9H20"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M12 13V17"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M10 15H14"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>
                      {isDragging
                        ? dict.upload_dragging || "Eliberați fișierul aici"
                        : dict.upload_click ||
                          "Selectați sau trageți un fișier"}
                    </span>
                    <br />
                    <small>{dict.upload_hint || "TXT sau CSV (max 1MB)"}</small>
                  </label>
                </div>
              )}

              <div className={styles.actions}>
                <div className={styles.count}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9 12L11 14L15 10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 3H5C4.46957 3 3.96086 3.21071 3.58579 3.58579C3.21071 3.96086 3 4.46957 3 5V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H19C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19V12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {count} {dict.entries_count_sep || "/"}{" "}
                  {dict.hero_entries || "intrări"}
                </div>
                <div className={styles.buttons}>
                  <button
                    className={`${styles.btn} ${styles.btnSecondary}`}
                    onClick={clearNames}
                    disabled={isProcessing}
                    aria-label={dict.btn_clear}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M18 6L6 18M6 6L18 18"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {dict.btn_clear || "Șterge"}
                  </button>
                  <button
                    className={`${styles.btn} ${
                      count === 0 ? styles.btnDisabled : styles.btnPrimary
                    }`}
                    onClick={drawRandomWinner}
                    disabled={isProcessing || count === 0}
                    aria-label={dict.hero_btn}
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
                    {isProcessing
                      ? dict.btn_drawing || "Selectare..."
                      : dict.hero_btn || "Selectează aleatoriu"}
                  </button>
                  <button
                    className={`${styles.btn} ${styles.btnTertiary}`}
                    onClick={copyList}
                    disabled={count === 0}
                    aria-label={dict.btn_copy || "Copy list"}
                  >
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
                    {dict.btn_copy || "Copiază"}
                  </button>
                </div>
              </div>
            </div>

            <div className={styles.historyCard}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>
                  {dict.history_title || "Istoric selecții"}
                </h3>
                <div className={styles.historyActions}>
                  <div className={styles.historyCount}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 8V12L15 15"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {history.length} {dict.history_items || "intrări"}
                  </div>
                  {history.length > 0 && (
                    <button
                      className={styles.historyClear}
                      onClick={clearHistory}
                      aria-label={dict.history_clear || "Clear history"}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M18 6L6 18M6 6L18 18"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  )}
                </div>
              </div>

              {history.length > 0 ? (
                <div className={styles.historyList}>
                  {history.map((item, index) => (
                    <div key={index} className={styles.historyItem}>
                      <div className={styles.historyPosition}>#{index + 1}</div>
                      <div className={styles.historyName}>{item}</div>
                      <div className={styles.historyDate}>
                        {formatDate(new Date())}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.historyEmpty}>
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 8V12M12 16H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <p>{dict.history_empty || "Niciun istoric disponibil"}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <Popup
          dict={dict}
          isOpen={showPopup}
          onClose={closePopup}
          winner={winner}
          onDrawAgain={drawAgain}
          countdown={countdown}
          loadingProgress={loadingProgress}
          isProcessing={isProcessing}
        />
      </div>
    </section>
  );
}

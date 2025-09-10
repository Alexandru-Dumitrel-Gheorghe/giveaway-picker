// components/Hero/Hero.tsx
import React, { useEffect, useRef, useState } from "react";
import styles from "./Hero.module.css";

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Animație numere statistici
  useEffect(() => {
    if (isVisible) {
      const counters = document.querySelectorAll(`.${styles.statNumber}`);

      counters.forEach((counter) => {
        const target = +counter.getAttribute("data-target")!;
        const count = +counter.getAttribute("data-count")!;
        const increment = target / 50;

        let currentCount = count;

        const updateCounter = () => {
          if (currentCount < target) {
            currentCount += increment;
            counter.textContent = Math.ceil(currentCount).toLocaleString();
            setTimeout(updateCounter, 25);
          } else {
            counter.textContent = target.toLocaleString();
          }
        };

        updateCounter();
      });
    }
  }, [isVisible]);

  return (
    <section ref={heroRef} className={styles.hero}>
      <div className={styles.backgroundPattern}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={`${styles.badge} ${isVisible ? styles.fadeIn : ""}`}>
            <span>SOLUȚIE ENTERPRISE</span>
          </div>

          <h1
            className={`${styles.title} ${isVisible ? styles.slideInUp : ""}`}
          >
            <span className={styles.titleLine}>Decizii imparțiale cu</span>
            <span className={styles.highlight}>Random Picker</span>
          </h1>

          <p className={`${styles.subtitle} ${isVisible ? styles.fadeIn : ""}`}>
            Platforma avansată pentru selecții aleatorii, extrageri și decizii
            echitabile în mediul corporativ. Tehnologie certificată pentru
            rezultate 100% neutre și verificabile.
          </p>

          <div className={`${styles.stats} ${isVisible ? styles.fadeIn : ""}`}>
            <div className={styles.stat}>
              <div
                className={styles.statNumber}
                data-target={100}
                data-count={0}
              >
                0
              </div>
              <div className={styles.statLabel}>Echitate garantată</div>
            </div>
            <div className={styles.stat}>
              <div
                className={styles.statNumber}
                data-target={10000}
                data-count={0}
              >
                0
              </div>
              <div className={styles.statLabel}>Selecții zilnice</div>
            </div>
            <div className={styles.stat}>
              <div
                className={styles.statNumber}
                data-target={256}
                data-count={0}
              >
                0
              </div>
              <div className={styles.statLabel}>Bit encriptie</div>
            </div>
          </div>

          <div
            className={`${styles.ctaContainer} ${
              isVisible ? styles.fadeIn : ""
            }`}
          >
            <button
              className={styles.primaryCta}
              onClick={() => {
                document
                  .getElementById("get-started")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span>Demo live</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12H19M19 12L12 5M19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button className={styles.secondaryCta}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.752 11.168L10.18 7.09999C9.78697 6.76199 9.20097 6.76099 8.80597 7.09799C8.41097 7.43499 8.39897 7.99999 8.77997 8.35099L12.348 11.399L8.77997 14.477C8.39897 14.828 8.41097 15.393 8.80597 15.73C9.00497 15.891 9.25297 15.973 9.50097 15.973C9.76297 15.973 10.025 15.882 10.226 15.701L14.752 11.701C15.082 11.414 15.082 10.913 14.752 10.626V11.168Z"
                  fill="currentColor"
                />
                <path
                  d="M12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Documentație</span>
            </button>
          </div>
        </div>

        <div className={styles.visual}>
          <div
            className={`${styles.visualContainer} ${
              isVisible ? styles.slideInRight : ""
            }`}
          >
            <div className={styles.analyticsCard}>
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21 7V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V7C3 4 4.5 2 8 2H16C19.5 2 21 4 21 7Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M15.5 2V9.85999C15.5 10.3 14.98 10.52 14.66 10.23L12.34 8.09003C12.15 7.91003 11.85 7.91003 11.66 8.09003L9.34003 10.23C9.02003 10.52 8.5 10.3 8.5 9.85999V2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 14H15"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 18H15"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3>Analytics Dashboard</h3>
                <div className={styles.cardBadge}>LIVE</div>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.chart}>
                  <div
                    className={styles.chartBar}
                    style={{ height: "60%" }}
                  ></div>
                  <div
                    className={styles.chartBar}
                    style={{ height: "80%" }}
                  ></div>
                  <div
                    className={styles.chartBar}
                    style={{ height: "45%" }}
                  ></div>
                  <div
                    className={styles.chartBar}
                    style={{ height: "75%" }}
                  ></div>
                  <div
                    className={styles.chartBar}
                    style={{ height: "90%" }}
                  ></div>
                  <div
                    className={styles.chartBar}
                    style={{ height: "65%" }}
                  ></div>
                </div>
                <div className={styles.chartLabels}>
                  <span>Lun</span>
                  <span>Mar</span>
                  <span>Mie</span>
                  <span>Joi</span>
                  <span>Vin</span>
                  <span>Sâm</span>
                </div>
              </div>
              <div className={styles.cardFooter}>
                <div className={styles.metric}>
                  <span className={styles.metricValue}>1,248</span>
                  <span className={styles.metricLabel}>
                    selecții săptămâna asta
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.floatingElement1}></div>
            <div className={styles.floatingElement2}></div>
            <div className={styles.floatingElement3}></div>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.scrollLine}></div>
        <span>Explorează</span>
      </div>
    </section>
  );
};

export default Hero;

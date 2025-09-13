import styles from "./Features.module.css";

export default function Features({ dict }: { dict: any }) {
  const items = [
    { t: dict.f1_t, d: dict.f1_d },
    { t: dict.f2_t, d: dict.f2_d },
    { t: dict.f3_t, d: dict.f3_d },
  ];

  return (
    <section className={styles.section} id="features">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>{dict.features_title}</h2>
          <p className={styles.subtitle}>
            {dict.features_subtitle ||
              "Descoperă cum funcționează aplicația noastră"}
          </p>
        </div>

        <div className={styles.grid}>
          {items.map((it, index) => (
            <div key={it.t} className={styles.card}>
              <div className={styles.cardIcon}>
                <div className={styles.iconWrapper}>
                  {index === 0 && (
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9.09 9C9.3251 8.33167 9.78915 7.76811 10.4 7.40913C11.0108 7.05016 11.7289 6.91894 12.4272 7.03871C13.1255 7.15848 13.7588 7.52152 14.2151 8.06353C14.6713 8.60553 14.9211 9.29152 14.92 10C14.92 12 11.92 13 11.92 13"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M12 17H12.01"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {index === 1 && (
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M16 3.13C16.8604 3.3503 17.623 3.8507 18.1676 4.55231C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {index === 2 && (
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M19.4 15C19.2669 15.2954 19.2272 15.6252 19.286 15.9431C19.3448 16.261 19.4992 16.5519 19.728 16.7783C22.448 19.3963 20.779 21.4983 18.1 20.7583C16.692 20.334 15.527 19.404 14.8 18.203"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M4.60002 15C4.73311 15.2954 4.7728 15.6252 4.714 15.9431C4.65521 16.261 4.50083 16.5519 4.27202 16.7783C1.55202 19.3963 3.22102 21.4983 5.90002 20.7583C7.30802 20.334 8.47302 19.404 9.20002 18.203"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M4.60002 9C4.73311 8.70462 4.7728 8.37484 4.714 8.05694C4.65521 7.73903 4.50083 7.44811 4.27202 7.22174C1.55202 4.60374 3.22102 2.50174 5.90002 3.24174C7.30802 3.66598 8.47302 4.59604 9.20002 5.797"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M19.4 9C19.2669 8.70462 19.2272 8.37484 19.286 8.05694C19.3448 7.73903 19.4992 7.44811 19.728 7.22174C22.448 4.60374 20.779 2.50174 18.1 3.24174C16.692 3.66598 15.527 4.59604 14.8 5.797"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
                <div className={styles.cardNumber}>0{index + 1}</div>
              </div>
              <h3 className={styles.cardTitle}>{it.t}</h3>
              <p className={styles.cardDescription}>{it.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

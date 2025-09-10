import styles from "./Features.module.css";

export default function Features({ dict }: { dict: any }) {
  const items = [
    { t: dict.f1_t, d: dict.f1_d },
    { t: dict.f2_t, d: dict.f2_d },
    { t: dict.f3_t, d: dict.f3_d },
  ];
  return (
    <section className="section" id="features">
      <div className="container">
        <h2 className={styles.h2}>{dict.features_title}</h2>
        <div className={styles.grid}>
          {items.map((it) => (
            <div key={it.t} className={styles.card}>
              <h3>{it.t}</h3>
              <p>{it.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

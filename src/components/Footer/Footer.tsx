import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer({ dict }: { dict: any }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.container}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>R</div>
            <h3 className={styles.brandText}>{dict.brand || "RandomPicker"}</h3>
            <p className={styles.desc}>
              {dict.footer_desc ||
                "Un tool simplu și rapid pentru a alege câștigători aleatoriu."}
            </p>
          </div>

          {/* Navigation */}
          <div className={styles.links}>
            <h4>{dict.footer_links || "Navigație"}</h4>
            <ul>
              <li>
                <a href="#features">{dict.nav_features || "Caracteristici"}</a>
              </li>
              <li>
                <a href="#how">{dict.nav_how || "Cum funcționează"}</a>
              </li>
              <li>
                <a href="#pricing">{dict.nav_pricing || "Prețuri"}</a>
              </li>
              <li>
                <a href="#get-started">{dict.nav_start || "Începe acum"}</a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className={styles.social}>
            <h4>{dict.footer_follow || "Urmărește-ne"}</h4>
            <div className={styles.icons}>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                >
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.4.36a9 9 0 0 1-2.88 1.1A4.52 4.52 0 0 0 16.11 0c-2.63 0-4.77 2.17-4.77 4.84 0 .38.04.75.12 1.1A12.94 12.94 0 0 1 3.15.9a4.9 4.9 0 0 0-.64 2.44c0 1.68.84 3.16 2.12 4.03A4.46 4.46 0 0 1 2 6.84v.06c0 2.35 1.63 4.31 3.77 4.76a4.5 4.5 0 0 1-2.15.08c.61 1.96 2.39 3.39 4.5 3.43A9.07 9.07 0 0 1 0 19.54 12.76 12.76 0 0 0 6.92 21c8.3 0 12.85-7 12.85-13.07v-.6A9.54 9.54 0 0 0 23 3z" />
                </svg>
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                >
                  <path d="M12 .5C5.73.5.5 5.74.5 12c0 5.1 3.29 9.4 7.86 10.94.58.1.79-.26.79-.57v-2c-3.2.71-3.87-1.56-3.87-1.56-.53-1.37-1.3-1.74-1.3-1.74-1.06-.72.08-.7.08-.7 1.17.08 1.78 1.23 1.78 1.23 1.04 1.82 2.74 1.3 3.41.99.1-.77.41-1.3.74-1.6-2.55-.3-5.23-1.3-5.23-5.75 0-1.27.45-2.3 1.2-3.12-.12-.3-.52-1.5.11-3.12 0 0 .97-.31 3.18 1.2a11.3 11.3 0 0 1 5.8 0c2.21-1.51 3.18-1.2 3.18-1.2.63 1.62.23 2.82.11 3.12.75.82 1.2 1.85 1.2 3.12 0 4.46-2.68 5.45-5.24 5.74.42.37.8 1.1.8 2.22v3.29c0 .31.21.68.8.57A11.51 11.51 0 0 0 23.5 12c0-6.26-5.23-11.5-11.5-11.5z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <div className={styles.container}>
          <span>
            © {new Date().getFullYear()} {dict.brand}
          </span>
          <a href="https://ag-webdev.de" target="_blank" rel="noreferrer">
            {dict.footer_made || "Creat de AG WebDev"}
          </a>
        </div>
      </div>
    </footer>
  );
}

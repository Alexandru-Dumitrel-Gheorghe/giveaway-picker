import styles from "./Footer.module.css";

export default function Footer({ dict }: { dict: any }) {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.row}>
          <span>
            © {new Date().getFullYear()} {dict.brand}
          </span>
          <a href="https://ag-webdev.de" target="_blank" rel="noreferrer">
            {dict.footer_made}
          </a>
        </div>
      </div>
    </footer>
  );
}

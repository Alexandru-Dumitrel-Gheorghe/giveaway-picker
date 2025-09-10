"use client";
import Link from "next/link";
import styles from "./LanguageSwitcher.module.css";
import { usePathname } from "next/navigation";

const locales = ["ro", "en", "de"] as const;

export default function LanguageSwitcher({
  current,
  label,
}: {
  current: "ro" | "en" | "de";
  label: string;
}) {
  const pathname = usePathname(); // ex: /ro, /en, /de
  const tail = pathname?.split("/").slice(2).join("/") ?? "";

  return (
    <div className={styles.wrap}>
      <span className={styles.label}>{label}:</span>
      <div>
        {locales.map((l) => (
          <Link
            key={l}
            href={`/${l}${tail ? `/${tail}` : ""}`}
            className={`${styles.link} ${current === l ? styles.active : ""}`}
          >
            {l.toUpperCase()}
          </Link>
        ))}
      </div>
    </div>
  );
}

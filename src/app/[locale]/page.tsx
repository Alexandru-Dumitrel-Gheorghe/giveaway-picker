import styles from "./page.module.css";
import { getDict, type Locale } from "@/lib/i18n";
import ClientHome from "./ClientHome";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params; // ✅ obligatoriu await în Next 15
  const dict = getDict(locale);

  return (
    <main className={styles.main}>
      <ClientHome dict={dict} locale={locale} />
    </main>
  );
}

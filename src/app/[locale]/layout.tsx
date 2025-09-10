import "../globals.css";

type Locale = "ro" | "en" | "de";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  // 👇 params este Promise în Next 15
  params: Promise<{ locale: Locale }>;
}) {
  // ✅ așteptăm params
  const { locale } = await params;

  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}

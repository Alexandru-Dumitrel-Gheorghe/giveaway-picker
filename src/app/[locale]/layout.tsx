import "../globals.css";

type Locale = "ro" | "en" | "de";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params; // ✅ await obligatoriu

  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}

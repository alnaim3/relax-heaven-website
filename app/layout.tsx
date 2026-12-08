import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Relax Heaven | ريلاكس هيفن - مساج واسترخاء",
  description: "استمتع بتجربة مساج واسترخاء راقية في ريلاكس هيفن.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}

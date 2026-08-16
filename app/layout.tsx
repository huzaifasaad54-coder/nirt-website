import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NIRT | Nutrition & Wellness",
  description:
    "Personalised, evidence-based nutrition guidance for healthier living.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
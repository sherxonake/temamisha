import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["cyrillic", "latin"],
});

export const metadata: Metadata = {
  title: "TEMA — Навоийдаги грузин ресторани",
  description:
    "TEMA — Навоийдаги биринчи грузин ресторани. Хинкали, хачапури, шашлик ва грузин виноси. Стол буюртма қилинг.",
};

export const viewport: Viewport = {
  themeColor: "#16191b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uz" className={`${serif.variable} ${sans.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}

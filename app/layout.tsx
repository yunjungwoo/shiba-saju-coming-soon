import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "시바사주 — 곧 오픈",
  description: "시바 4마리가 함께 보는 AI 사주. 곧 오픈합니다.",
  openGraph: {
    title: "시바사주 — 곧 오픈",
    description: "시바 4마리가 함께 보는 AI 사주. 곧 오픈합니다.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

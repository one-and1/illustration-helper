import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "일러스트 제작 도우미",
  description: "오늘 그릴 일러스트 주제 2개를 추천하는 개인용 웹앱",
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
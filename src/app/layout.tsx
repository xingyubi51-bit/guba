import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "古巴全景档案与超长系列制作工作台：1868–2026 历史事件、人物群像与分集策划",
  description:
    "面向超长多季系列科普与纪实内容创作的古巴全景数据库、人物群像、跨集暗线、民间高频词典与分集策划工作台。",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FAF7F2] text-[#1C1B18] antialiased selection:bg-[#C44D34]/20 selection:text-[#1C1B18]">
        {children}
      </body>
    </html>
  );
}

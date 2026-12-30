import type { Metadata } from "next";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kuloud · 个人作品集",
  description:
    "杭州开发者 Kuloud 的开源作品集，涵盖 Flutter 地图、Android 定位、Web 应用与端侧 AI。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}

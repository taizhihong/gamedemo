import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "逆页录：空名潮 · 第一章 Demo",
  description: "四个国家，四种年代，一场持续十三分钟的历史删改。女性向多视角叙事游戏第一章。",
  openGraph: {
    title: "逆页录：空名潮",
    description: "四个国家，四种年代，一场持续十三分钟的历史删改。",
    images: [{ url: "/art/cover.png", width: 1586, height: 992, alt: "逆页录：空名潮" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}

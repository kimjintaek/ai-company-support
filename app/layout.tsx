import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import UTMSourceCapture from "./components/UTMSourceCapture";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "다온지원센터 | AI 정책자금·기업지원사업 진단 및 매칭",
  description: "다온지원센터의 정책자금·기업지원사업 기본 정보와 기업정보 등록 및 문의는 무료입니다. 필요한 전문 컨설팅은 별도로 안내합니다.",
  openGraph: {
    title: "다온지원센터 | AI 정책자금·기업지원사업 진단 및 매칭",
    description: "다온지원센터의 정책자금·기업지원사업 기본 정보와 기업정보 등록 및 문의는 무료입니다. 필요한 전문 컨설팅은 별도로 안내합니다.",
    url: "https://ai-company-support.vercel.app",
    siteName: "다온지원센터",
    locale: "ko_KR",
    type: "website",
  },
  verification: {
    other: {
      "naver-site-verification": "66c212623954594cd95a6533dd59ecf89d1db5cb",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <UTMSourceCapture />
        <Analytics />
      </body>
    </html>
  );
}

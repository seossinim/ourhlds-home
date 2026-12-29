import type { Metadata } from "next";

const description =
  "아우어에이치엘디에스 서은호 대표의 주요 경력과 AI 경영진 자비스·프라이데이·에디스의 역할, 자체 AI 통합 경영시스템을 소개합니다.";

export const metadata: Metadata = {
  title: "대표 · 경영진",
  description,
  alternates: { canonical: "/ceo" },
  twitter: {
    card: "summary_large_image",
    title: "대표 · 경영진 | OUR H.L.D.S",
    description,
    images: ["/og-image.png"],
  },
  openGraph: {
    title: "대표 · 경영진 | OUR H.L.D.S",
    description,
    siteName: "아우어에이치엘디에스",
    url: "/ceo",
    images: ["/og-image.png"],
    locale: "ko_KR",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

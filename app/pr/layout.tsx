import type { Metadata } from "next";
import "../press11.css";

const description =
  "아우어에이치엘디에스의 기업 소식과 언론 보도, 베리덕 검색 엔진과 웹마스터센터 소식, 베리덕·홀로알다 공식 CF와 광고·마케팅·IT 개발 통합 플랫폼 아우어 시그널의 AI·데이터 솔루션을 소개합니다.";

export const metadata: Metadata = {
  title: "미디어 · 기업 소식",
  description,
  alternates: { canonical: "/pr" },
  twitter: {
    card: "summary_large_image",
    title: "미디어 · 기업 소식 | OUR H.L.D.S",
    description,
    images: ["/og-image.png"],
  },
  openGraph: {
    title: "미디어 · 기업 소식 | OUR H.L.D.S",
    description,
    url: "/pr",
    images: ["/og-image.png"],
    locale: "ko_KR",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

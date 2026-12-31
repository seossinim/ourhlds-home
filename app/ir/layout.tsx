import type { Metadata } from "next";

const description =
  "광고·마케팅·IT 개발 통합 플랫폼 아우어 시그널의 AI·데이터 솔루션과 아우어에이치엘디에스의 수익 모델, 자체 검색 기술, 프리시리즈 A 투자유치 목표 5억 원을 소개합니다.";

export const metadata: Metadata = {
  title: "기업 정보 · IR",
  description,
  alternates: { canonical: "/ir" },
  twitter: {
    card: "summary_large_image",
    title: "기업 정보 · IR | OUR H.L.D.S",
    description,
    images: ["/images/our-hlds-public-ir.jpg?v=2f990383"],
  },
  openGraph: {
    title: "기업 정보 · IR | OUR H.L.D.S",
    description,
    siteName: "아우어에이치엘디에스",
    url: "/ir",
    images: ["/images/our-hlds-public-ir.jpg?v=2f990383"],
    locale: "ko_KR",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

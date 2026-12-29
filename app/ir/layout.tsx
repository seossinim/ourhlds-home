import type { Metadata } from "next";

const description =
  "베리덕 자체 검색 엔진 구축과 연예Wa닷컴 웹사이트 개편 등 다섯 사업의 현황을 소개합니다. 2026년 온라인 IR 발표 자료와 영상을 확인하세요.";

export const metadata: Metadata = {
  title: "기업 정보 · IR",
  description,
  alternates: { canonical: "/ir" },
  twitter: {
    card: "summary_large_image",
    title: "기업 정보 · IR | OUR H.L.D.S",
    description,
    images: ["/og-image.png"],
  },
  openGraph: {
    title: "기업 정보 · IR | OUR H.L.D.S",
    description,
    siteName: "아우어에이치엘디에스",
    url: "/ir",
    images: ["/og-image.png"],
    locale: "ko_KR",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

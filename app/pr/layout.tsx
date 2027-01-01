import type { Metadata } from "next";
import "../press11.css";

const description =
  "베리덕·홀로알다·연예Wa닷컴 광고주센터 오픈과 자체 개발한 부정클릭 방지 시스템, 베리덕 검색 엔진과 웹마스터센터, 아우어 시그널의 AI·데이터 솔루션 등 기업 소식과 언론 보도를 전합니다.";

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

import type { Metadata } from "next";

const description =
  "아우어에이치엘디에스 사업 제휴, 광고·커머스, AI 검색 기술, 연예Wa닷컴 미디어 협력과 언론 취재·강연을 위한 공식 문의처입니다.";

export const metadata: Metadata = {
  title: "문의",
  description,
  alternates: { canonical: "/contact" },
  twitter: {
    card: "summary_large_image",
    title: "문의 | OUR H.L.D.S",
    description,
    images: ["/og-image.png"],
  },
  openGraph: {
    title: "문의 | OUR H.L.D.S",
    description,
    siteName: "아우어에이치엘디에스",
    url: "/contact",
    images: ["/og-image.png"],
    locale: "ko_KR",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

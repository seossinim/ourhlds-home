import type { Metadata } from "next";

const description =
  "베리덕 4.0, 홀로알다 2.0, 연예Wa닷컴의 광고주센터와 CPC 부정클릭 방지 시스템, 원아우어와 광고·마케팅·IT 개발 통합 플랫폼 아우어 시그널의 AI·데이터 솔루션을 소개합니다.";

export const metadata: Metadata = {
  title: "사업 소개",
  description,
  alternates: { canonical: "/business" },
  twitter: {
    card: "summary_large_image",
    title: "사업 소개 | OUR H.L.D.S",
    description,
    images: ["/og-image.png"],
  },
  openGraph: {
    title: "사업 소개 | OUR H.L.D.S",
    description,
    url: "/business",
    images: ["/og-image.png"],
    locale: "ko_KR",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

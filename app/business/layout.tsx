import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "사업 소개",
  description: "베리덕 4.0, 홀로알다 2.0, 연예Wa닷컴, 원아우어, 아우어 시그널의 서비스와 브랜드 영상을 소개합니다.",
  alternates: { canonical: "/business" },
  twitter: {
    card: "summary_large_image",
    title: "사업 소개 | OUR H.L.D.S",
    description: "베리덕 4.0, 홀로알다 2.0, 연예Wa닷컴, 원아우어, 아우어 시그널의 서비스와 브랜드 영상을 소개합니다.",
    images: ["/og-image.png"],
  },
  openGraph: {
    title: "사업 소개 | OUR H.L.D.S",
    description: "베리덕 4.0, 홀로알다 2.0, 연예Wa닷컴, 원아우어, 아우어 시그널의 서비스와 브랜드 영상을 소개합니다.",
    url: "/business",
    images: ["/og-image.png"],
    locale: "ko_KR",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

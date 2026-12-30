import type { Metadata } from "next";
import { enterwaDevelopment } from "../development";

const description =
  `홀로 프로젝트부터 홀로알다 2.0 출시, 베리덕 자체 검색 엔진 구축과 ${enterwaDevelopment.title}까지 아우어에이치엘디에스의 발자취를 소개합니다.`;

export const metadata: Metadata = {
  title: "기업 연혁",
  description,
  alternates: { canonical: "/history" },
  twitter: {
    card: "summary_large_image",
    title: "기업 연혁 | OUR H.L.D.S",
    description,
    images: ["/og-image.png"],
  },
  openGraph: {
    title: "기업 연혁 | OUR H.L.D.S",
    description,
    url: "/history",
    images: ["/og-image.png"],
    locale: "ko_KR",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

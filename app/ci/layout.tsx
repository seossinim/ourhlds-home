import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "기업 아이덴티티",
  description: "OUR H.L.D.S 공식 로고 및 브랜드 아이덴티티",
  alternates: { canonical: "/ci" },
  twitter: {
    card: "summary_large_image",
    title: "기업 아이덴티티 | OUR H.L.D.S",
    description: "OUR H.L.D.S 공식 로고 및 브랜드 아이덴티티",
    images: ["/og-image.png"],
  },
  openGraph: {
    title: "기업 아이덴티티 | OUR H.L.D.S",
    description: "OUR H.L.D.S 공식 로고 및 브랜드 아이덴티티",
    url: "/ci",
    images: ["/og-image.png"],
    locale: "ko_KR",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

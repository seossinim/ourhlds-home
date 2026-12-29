import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./finish.css";
import { contactEmail } from "./executive-contacts";
import RevealEffects from "./components/reveal-effects";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";

const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  weight: "45 920",
  display: "swap",
  variable: "--font-ko",
});
const manrope = localFont({
  src: "./fonts/ManropeVariable.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-en",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://ourhlds.com"),
  title: { default: "아우어에이치엘디에스 | OUR H.L.D.S", template: "%s | OUR H.L.D.S" },
  alternates: { canonical: "/" },
  description:
    "차세대 AI 검색 종합 포털 베리덕과 홀로알다, 연예Wa닷컴, 원아우어, 아우어 시그널을 통해 사람과 정보, 브랜드를 잇는 아우어에이치엘디에스입니다.",

  keywords: [
    "아우어에이치엘디에스",
    "OUR H.L.D.S",
    "1인 가구",
    "스타트업",
    "라이프스타일",
    "OUR SIGNAL",
    "홀로알다",
    "1OUR",
    "온라인 광고",
    "플랫폼",
    "베리덕",
    "연예Wa닷컴",
    "웹마스터센터",
    "자체 검색 엔진",
    "AI 경영진",
    "자체 소프트웨어 개발",
  ],

  authors: [{ name: "서은호" }],
  creator: "아우어에이치엘디에스",

  verification: {
    google: "cV8cwZ69vH8yYGYq3QsSVHEPLrkFrf1_Bi4AAb8CuDU",
    other: {
      "naver-site-verification": "c51aefcf64cd122b5be9d4958db6681a9c1eb162",
    },
  },

  openGraph: {
    title: "아우어에이치엘디에스 | OUR H.L.D.S",
    description: "AI 검색과 커뮤니티, 디지털 미디어, 커머스, 광고를 연결하는 아우어에이치엘디에스",
    url: "https://ourhlds.com",
    siteName: "아우어에이치엘디에스",
    locale: "ko_KR",
    type: "website",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "OUR H.L.D.S · 일상의 경계를 넘어, 새로운 가능성을 연결합니다.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "아우어에이치엘디에스 | OUR H.L.D.S",
    description: "AI 검색과 커뮤니티, 디지털 미디어, 커머스, 광고를 연결하는 아우어에이치엘디에스",
    images: ["/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://ourhlds.com/#company",
      name: "아우어에이치엘디에스",
      alternateName: "OUR H.L.D.S",
      url: "https://ourhlds.com/",
      logo: "https://ourhlds.com/icon.png",
      foundingDate: "2024-07-19",
      email: contactEmail,
      telephone: "+82-507-1350-5806",
      brand: ["베리덕", "홀로알다", "연예Wa닷컴", "원아우어", "아우어 시그널"].map((name) => ({ "@type": "Brand", name })),
      sameAs: ["https://blog.naver.com/ourhldscompany"],
    },
    {
      "@type": "WebSite",
      name: "OUR H.L.D.S",
      alternateName: "아우어에이치엘디에스",
      url: "https://ourhlds.com/",
      inLanguage: "ko-KR",
      publisher: { "@id": "https://ourhlds.com/#company" },
    },
  ],
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      data-scroll-behavior="smooth"
      className={`h-full antialiased ${pretendard.variable} ${manrope.variable}`}
    >
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <SiteHeader />
        {children}
        <SiteFooter />
        <RevealEffects />
      </body>
    </html>
  );
}

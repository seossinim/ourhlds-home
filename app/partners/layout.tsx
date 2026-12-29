import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "파트너 · 네트워크",
  description: "기업 협력 및 스타트업 네트워크",
  alternates: { canonical: "/partners" },
  twitter: {
    card: "summary_large_image",
    title: "파트너 · 네트워크 | OUR H.L.D.S",
    description: "기업 협력 및 스타트업 네트워크",
    images: ["/og-image.png"],
  },
  openGraph: {
    title: "파트너 · 네트워크 | OUR H.L.D.S",
    description: "기업 협력 및 스타트업 네트워크",
    url: "/partners",
    images: ["/og-image.png"],
    locale: "ko_KR",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

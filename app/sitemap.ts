import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/business", "/ceo", "/pr", "/history", "/ci", "/partners", "/ir", "/contact"].map((path) => ({
    url: "https://ourhlds.com" + path,
    changeFrequency: path === "/pr" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}

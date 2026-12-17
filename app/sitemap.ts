import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

const PAGES = ["", "/work", "/services", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(p => ({ url: SITE_URL + p, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}

import type { MetadataRoute } from "next";
import { navLinks, SITE_URL } from "@/data/nav";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...navLinks.map((link) => link.href), "/contact"].map((path) => ({
    url: new URL(path, SITE_URL).href,
  }));
}

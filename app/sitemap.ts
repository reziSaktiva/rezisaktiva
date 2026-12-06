import type { MetadataRoute } from "next";
import { projectCaseUrls, r1PageUrls } from "@/lib/site-routes";

/**
 * SSG build time, used as `lastModified` for every entry (T-087.4 safe fix).
 * Every page regenerates on deploy, so build time is an honest "last
 * modified" signal without per-page tracking.
 */
const BUILD_DATE = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...r1PageUrls().map(({ url }) => ({ url, lastModified: BUILD_DATE })),
    ...projectCaseUrls().map(({ url }) => ({ url, lastModified: BUILD_DATE })),
  ];
}

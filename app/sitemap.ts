import type { MetadataRoute } from "next";

import { allAnswerRecords } from "@/lib/answers/store";
import { FIRM } from "@/lib/firm";
import { listArticles, listChannels } from "@/lib/learn/store";
import { listMembers } from "@/lib/team/store";

const STATIC_PATHS = [
  "/",
  "/work/wealth-management",
  "/work/investment-management",
  "/firm/why-fairview",
  "/firm/fees",
  "/firm/technology",
  "/firm/community",
  "/firm/privacy",
  "/team",
  "/answers",
  "/learn",
  "/contact",
  "/login",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [answers, channels, articles, members] = await Promise.all([
    allAnswerRecords(),
    listChannels(),
    listArticles({ publishedOnly: true }),
    listMembers({ publishedOnly: true }),
  ]);

  const paths = [
    ...STATIC_PATHS,
    ...answers.map((a) => `/answers/${a.slug}`),
    ...channels.map((c) => `/learn/${c.slug}`),
    ...articles.map((a) => `/learn/${a.channel}/${a.slug}`),
    ...members.map((m) => `/team/${m.slug}`),
  ];

  return paths.map((path) => ({
    url: `${FIRM.siteUrl}${path === "/" ? "" : path}`,
  }));
}

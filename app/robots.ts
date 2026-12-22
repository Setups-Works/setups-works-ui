import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/*
 * Bots that collect pages for AI training or AI search. Left out on purpose: Claude-User, ChatGPT-User,
 * Perplexity-User and MistralAI-User, which open a page because a person asked. The “Copy prompt” buttons need them.
 * This is a request. A bot that ignores it has to be blocked at the host.
 */
const aiCrawlers = [
  "GPTBot", "OAI-SearchBot", "ClaudeBot", "Claude-SearchBot", "anthropic-ai", "CCBot", "Google-Extended", "Applebot-Extended",
  "PerplexityBot", "meta-externalagent", "FacebookBot", "Bytespider", "Amazonbot", "cohere-ai", "cohere-training-data-crawler",
  "DuckAssistBot", "AI2Bot", "Diffbot", "omgili", "omgilibot", "ImagesiftBot", "Timpibot", "YouBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, disallow: "/" },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

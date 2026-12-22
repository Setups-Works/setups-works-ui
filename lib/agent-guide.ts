import { siteUrl } from "@/lib/site";
import { readSource } from "@/lib/source";

/** content/agent-guide.md with this site’s address filled in. */
export const agentGuide = async () => (await readSource("content/agent-guide.md")).replaceAll("{{SITE}}", siteUrl).trim();

/** The guide as an agent skill: the same text, with the heading that tells an agent when to open it. */
export const agentSkill = async () => `---
name: setups-works-ui
description: "Design rules and components for Setups Works UI. Use when building or changing any React user interface in this project: pages, forms, tables, dialogs, charts, or their wording."
---

${await agentGuide()}
`;

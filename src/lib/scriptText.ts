import type { ScriptResult } from "@/components/ScriptOutput";

/** Timed dialogue only, as used by the video prompt builder. */
export const dialogueText = (result: ScriptResult) =>
  result.script.map((s) => `[${s.timestamp}] ${s.dialogue}`).join("\n\n");

export const plainText = (result: ScriptResult, title: string) =>
  `${title}\n\n"${result.hook.text}"\n\n${dialogueText(result)}\n\n${result.cta}`;

interface Headings {
  hook: string;
  show: string;
  broll: string;
  cta: string;
  tags: string;
}

/** The whole script with directions, for the downloaded file. */
export const markdownText = (result: ScriptResult, title: string, h: Headings) =>
  [
    `# ${title}`,
    `## ${h.hook}\n\n${result.hook.text}`,
    ...result.script.map((s) =>
      [`## ${s.timestamp}`, s.dialogue, `*${h.show}:* ${s.visualDirection}`, s.bRollSuggestion && `*${h.broll}:* ${s.bRollSuggestion}`]
        .filter(Boolean)
        .join("\n\n"),
    ),
    `## ${h.cta}\n\n${result.cta}`,
    `## ${h.tags}\n\n${result.seoTags.map(hashtag).join(" ")}`,
  ].join("\n\n") + "\n";

export const hashtag = (tag: string) => `#${tag.trim().replace(/^#+/, "").replace(/\s+/g, "")}`;

export const fileName = (title: string) =>
  `${title.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 60) || "script"}.md`;

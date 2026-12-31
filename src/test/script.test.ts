import { describe, expect, it } from "vitest";
import { justify } from "@/lib/justify";
import { fileName, hashtag, markdownText, plainText } from "@/lib/scriptText";
import { ideaTemplates } from "@/lib/ideaTemplates";
import { platforms, quickBrief } from "@/lib/papers";
import type { ScriptResult } from "@/components/ScriptOutput";

const result: ScriptResult = {
  titleOptions: ["First", "Second"],
  hook: { text: "Your tea is missing one thing.", hookType: "question" },
  script: [
    { timestamp: "00:00", section: "hook", dialogue: "Line one", visualDirection: "A glass", bRollSuggestion: null },
    { timestamp: "00:05", section: "cta", dialogue: "Line two", visualDirection: "A pot", bRollSuggestion: "Steam" },
  ],
  cta: "Save this",
  seoTags: ["iraqi tea", "#chai"],
  estimatedWordCount: 12,
  retentionStrategyNotes: "Open loop",
};

describe("script export", () => {
  it("copies the title the visitor picked, with every line in order", () => {
    const text = plainText(result, "Second");
    expect(text.startsWith("Second\n")).toBe(true);
    expect(text.indexOf("Line one")).toBeLessThan(text.indexOf("Line two"));
  });

  it("leaves out B-roll where there is none", () => {
    const text = markdownText(result, "First", { hook: "Hook", show: "Show", broll: "B-roll", cta: "End", tags: "Tags" });
    expect(text.match(/\*B-roll:\*/g)).toHaveLength(1);
    expect(text).toContain("#iraqitea #chai");
  });

  it("writes usable hashtags and file names in both languages", () => {
    expect(hashtag("##iraqi tea")).toBe("#iraqitea");
    expect(fileName("شايك ينقصه شيء واحد؟")).toBe("شايك-ينقصه-شيء-واحد.md");
    expect(fileName("???")).toBe("script.md");
  });
});

describe("home page data", () => {
  it("gives every platform a length and every idea a known platform", () => {
    for (const { value } of platforms) expect(quickBrief("Tea", value, "ar").targetDuration).toBeTruthy();
    for (const idea of ideaTemplates) expect(platforms.map((p) => p.value)).toContain(idea.values.platform);
  });

  it("fills every row of the ideas wall", () => {
    const ratios = [...ideaTemplates.map((i) => platforms.find((p) => p.value === i.values.platform)!.ratio), 9 / 16];
    const frames = justify(ratios, 4);
    expect(frames).toHaveLength(ratios.length);
    let row = 0;
    for (const { share } of frames) {
      row += share;
      if (row > 0.999) row = row > 1.001 ? NaN : 0;
    }
    expect(row).toBe(0);
  });
});

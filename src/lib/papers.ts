import type { ScriptInput } from "@/components/ScriptForm";

export type Language = "en" | "ar";
export type Localized = Record<Language, string>;
export type Paper = "white" | "blue" | "pink" | "yellow" | "green" | "goldenrod" | "salmon" | "cherry";

/** Sheet colours for the 3D scene; keep in step with the --sheet-* tokens in index.css. */
export const paperHex: Record<Paper, string> = {
  white: "#ffffff",
  blue: "#80c8ff",
  pink: "#ffa3cb",
  yellow: "#ffe047",
  green: "#83e39a",
  goldenrod: "#ffb029",
  salmon: "#ff9675",
  cherry: "#f53d53",
};

export const sheet = (paper: Paper) => `var(--sheet-${paper})`;
export const ground = (paper: Paper) => (paper === "white" ? "var(--ground)" : `var(--ground-${paper})`);

export interface Option {
  value: string;
  /** How it reads on its own. */
  label: Localized;
  /** How it reads inside the brief sentence, when that differs. */
  phrase?: Localized;
}

export interface PlatformOption extends Option {
  paper: Paper;
  /** Frame shape the platform publishes in. */
  ratio: number;
  /** A sensible running time when the visitor has not picked one. */
  duration: string;
}

const same = (text: string): Localized => ({ en: text, ar: text });

export const platforms: PlatformOption[] = [
  { value: "youtube", label: same("YouTube"), paper: "salmon", ratio: 16 / 9, duration: "5min" },
  { value: "tiktok", label: same("TikTok"), paper: "yellow", ratio: 9 / 16, duration: "60s" },
  { value: "reels", label: same("Reels"), paper: "pink", ratio: 9 / 16, duration: "60s" },
  { value: "course", label: { en: "Course", ar: "دورة" }, phrase: { en: "an online course", ar: "دورة تعليمية" }, paper: "green", ratio: 16 / 9, duration: "10min" },
  { value: "webinar", label: { en: "Webinar", ar: "ندوة" }, phrase: { en: "a webinar", ar: "ندوة مباشرة" }, paper: "goldenrod", ratio: 16 / 9, duration: "15min+" },
];

export const platformOf = (value: string) => platforms.find((p) => p.value === value) ?? platforms[0];

export const durations: Option[] = [
  { value: "30s", label: { en: "30 seconds", ar: "30 ثانية" }, phrase: { en: "30-second", ar: "30 ثانية" } },
  { value: "60s", label: { en: "60 seconds", ar: "60 ثانية" }, phrase: { en: "60-second", ar: "60 ثانية" } },
  { value: "3min", label: { en: "3 minutes", ar: "3 دقائق" }, phrase: { en: "3-minute", ar: "3 دقائق" } },
  { value: "5min", label: { en: "5 minutes", ar: "5 دقائق" }, phrase: { en: "5-minute", ar: "5 دقائق" } },
  { value: "10min", label: { en: "10 minutes", ar: "10 دقائق" }, phrase: { en: "10-minute", ar: "10 دقائق" } },
  { value: "15min+", label: { en: "Over 15 minutes", ar: "أكثر من 15 دقيقة" }, phrase: { en: "15-minute-plus", ar: "أكثر من 15 دقيقة" } },
];

export const tones: Option[] = [
  { value: "educational", label: { en: "educational", ar: "تعليمي" } },
  { value: "entertaining", label: { en: "entertaining", ar: "ترفيهي" } },
  { value: "dramatic", label: { en: "dramatic", ar: "درامي" } },
  { value: "casual", label: { en: "casual", ar: "عفوي" } },
  { value: "motivational", label: { en: "motivational", ar: "تحفيزي" } },
];

export const scriptLanguages: Option[] = [
  { value: "en", label: { en: "English", ar: "الإنجليزية" } },
  { value: "ar", label: { en: "Arabic", ar: "العربية" } },
  { value: "both", label: { en: "English and Arabic", ar: "العربية والإنجليزية" } },
];

export const labelOf = (options: Option[], value: string, language: Language) =>
  options.find((o) => o.value === value)?.label[language] ?? value;

/** What the hero hands to the brief: a topic, a platform and that platform's usual length. */
export const quickBrief = (topic: string, platform: string, language: Language): Partial<ScriptInput> => ({
  topic,
  platform,
  targetDuration: platformOf(platform).duration,
  language,
});

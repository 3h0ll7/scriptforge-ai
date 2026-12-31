import { useEffect, useState, type CSSProperties } from "react";
import { Copy, Download, MonitorPlay } from "lucide-react";
import { toast } from "sonner";
import { useAppSettings } from "@/hooks/useAppSettings";
import Teleprompter from "@/components/Teleprompter";
import VideoPromptBuilder from "@/components/VideoPromptBuilder";
import type { ScriptInput } from "@/components/ScriptForm";
import { durations, labelOf, platformOf, sheet, type Paper } from "@/lib/papers";
import { fileName, hashtag, markdownText, plainText } from "@/lib/scriptText";

export interface ScriptSection {
  timestamp: string;
  section: string;
  dialogue: string;
  visualDirection: string;
  bRollSuggestion: string | null;
}

export interface ScriptResult {
  titleOptions: string[];
  hook: { text: string; hookType: string };
  script: ScriptSection[];
  cta: string;
  seoTags: string[];
  estimatedWordCount: number;
  retentionStrategyNotes: string;
}

/** Scenes run through the revision papers in their real order. */
const scenePapers: Paper[] = ["blue", "pink", "yellow", "green", "goldenrod", "salmon"];

export default function ScriptOutput({ result, input }: { result: ScriptResult; input: ScriptInput }) {
  const { t, language } = useAppSettings();
  const [title, setTitle] = useState(result.titleOptions[0] ?? input.topic);
  const [prompting, setPrompting] = useState(false);

  useEffect(() => setTitle(result.titleOptions[0] ?? input.topic), [result, input.topic]);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(t("copied"));
    } catch {
      toast.error(t("copy_failed"));
    }
  };

  const download = () => {
    const text = markdownText(result, title, {
      hook: t("hook"), show: t("you_show"), broll: t("b_roll"), cta: t("call_to_action"), tags: t("seo_tags"),
    });
    const url = URL.createObjectURL(new Blob([text], { type: "text/markdown;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName(title);
    link.click();
    URL.revokeObjectURL(url);
  };

  const facts = [
    platformOf(input.platform).label[language],
    labelOf(durations, input.targetDuration, language),
    `${result.estimatedWordCount} ${t("words")}`,
  ];

  return (
    <div className="space-y-5">
      <article className="sheet" aria-label={title}>
        <header className="grid gap-x-12 gap-y-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:p-14">
          <fieldset>
            <legend className="font-semibold">{t("title_options")}</legend>
            <div className="mt-3 space-y-1">
              {result.titleOptions.map((option) => (
                <label key={option} className="group flex cursor-pointer items-start gap-3 sm:gap-4">
                  <input type="radio" name="script-title" checked={title === option} onChange={() => setTitle(option)} className="mt-[0.7em] h-5 w-5 shrink-0 accent-black" />
                  <span dir="auto" className={`min-w-0 flex-1 text-[clamp(1.4rem,2.9vw,2.4rem)] leading-[1.18] tracking-[-0.035em] rtl:leading-[1.45] rtl:tracking-normal ${title === option ? "font-semibold" : "font-light"}`}>
                    {option}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-lg lg:flex-col lg:text-end">
            {facts.map((fact) => <li key={fact}>{fact}</li>)}
          </ul>
          <div className="no-print flex flex-wrap gap-3 lg:col-span-2">
            <button type="button" className="btn btn-ink" onClick={() => setPrompting(true)}><MonitorPlay aria-hidden="true" /> {t("prompter_open")}</button>
            <button type="button" className="btn btn-line" onClick={() => copy(plainText(result, title))}><Copy aria-hidden="true" /> {t("copy_script")}</button>
            <button type="button" className="btn btn-line" onClick={download}><Download aria-hidden="true" /> {t("download_script")}</button>
          </div>
        </header>

        <section className="bg-sheet-yellow px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
          <h3 className="font-semibold tracking-normal">{t("first_seconds")}</h3>
          <p dir="auto" className="mt-2 max-w-[26ch] text-[clamp(1.8rem,4.4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.045em] rtl:leading-[1.4] rtl:tracking-normal">{result.hook.text}</p>
        </section>

        <section aria-label={t("full_script")}>
          <div className="hidden grid-cols-[8.5rem_minmax(0,1.35fr)_minmax(0,1fr)] gap-x-8 px-0 pt-8 font-semibold md:grid" aria-hidden="true">
            <span className="ps-6">{t("time")}</span><span>{t("you_say")}</span><span>{t("you_show")}</span>
          </div>
          <ol className="py-4 md:pt-3">
            {result.script.map((scene, i) => (
              <li key={i} className="grid gap-x-8 md:grid-cols-[8.5rem_minmax(0,1.35fr)_minmax(0,1fr)]" style={{ "--paper": sheet(scenePapers[i % scenePapers.length]) } as CSSProperties}>
                <span dir="ltr" className="tnum bg-[hsl(var(--paper))] px-6 py-2 text-2xl font-semibold tracking-tight md:py-6 rtl:text-end">{scene.timestamp}</span>
                <p dir="auto" className="px-6 pt-4 text-xl leading-snug md:px-0 md:py-6">{scene.dialogue}</p>
                <div className="px-6 pb-7 pt-3 md:py-6 md:pe-10 md:ps-0">
                  <p dir="auto"><span className="font-semibold md:sr-only">{t("you_show")}: </span>{scene.visualDirection}</p>
                  {scene.bRollSuggestion && <p dir="auto" className="mt-2"><span className="font-semibold">{t("b_roll")}:</span> {scene.bRollSuggestion}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-sheet-cherry px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
          <h3 className="font-semibold tracking-normal">{t("call_to_action")}</h3>
          <p dir="auto" className="mt-2 max-w-[34ch] text-[clamp(1.5rem,3vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.04em] rtl:leading-[1.45] rtl:tracking-normal">{result.cta}</p>
        </section>

        <div className="grid gap-10 p-6 sm:p-10 md:grid-cols-2 lg:p-14">
          <section>
            <h3 className="text-xl font-semibold">{t("retention_strategy")}</h3>
            <p dir="auto" className="mt-3 leading-relaxed">{result.retentionStrategyNotes}</p>
          </section>
          <section>
            <h3 className="text-xl font-semibold">{t("seo_tags")}</h3>
            <p dir="auto" className="mt-3 leading-relaxed">{result.seoTags.map(hashtag).join(" ")}</p>
            <button type="button" className="btn btn-line no-print mt-5" onClick={() => copy(result.seoTags.map(hashtag).join(" "))}><Copy aria-hidden="true" /> {t("copy_tags")}</button>
          </section>
        </div>
      </article>

      <VideoPromptBuilder input={input} result={result} />
      <Teleprompter open={prompting} onClose={() => setPrompting(false)} title={title} lines={result.script.map((s) => s.dialogue)} />
    </div>
  );
}

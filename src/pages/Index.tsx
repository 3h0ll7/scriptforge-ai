import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Navbar, { Mark } from "@/components/Navbar";
import Hero from "@/components/Hero";
import PaperSky from "@/components/PaperSky";
import FilmStrip from "@/components/film/FilmStrip";
import IdeaGallery from "@/components/IdeaGallery";
import ScriptForm, { type ScriptInput, type ScriptPreset } from "@/components/ScriptForm";
import ScriptOutput, { type ScriptResult } from "@/components/ScriptOutput";
import WritingState from "@/components/WritingState";
import { useAppSettings } from "@/hooks/useAppSettings";
import { errorKey, generateScript } from "@/lib/generateScript";
import type { IdeaTemplate } from "@/lib/ideaTemplates";
import { ground, paperHex, platformOf, quickBrief } from "@/lib/papers";

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

export default function Index() {
  const { t, language } = useAppSettings();
  const [result, setResult] = useState<ScriptResult | null>(null);
  const [input, setInput] = useState<ScriptInput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preset, setPreset] = useState<ScriptPreset | null>(null);
  const [topic, setTopic] = useState("");
  const [example, setExample] = useState(t("topic_placeholder"));
  const [platform, setPlatform] = useState("youtube");
  const [briefPlatform, setBriefPlatform] = useState("youtube");
  const busy = useRef(false);

  const generate = useCallback(async (next: ScriptInput) => {
    if (busy.current) return;
    busy.current = true;
    setInput(next);
    setResult(null);
    setError(null);
    setIsLoading(true);
    try {
      setResult(await generateScript(next));
    } catch (err) {
      setError(errorKey(err));
    } finally {
      busy.current = false;
      setIsLoading(false);
    }
  }, []);

  // Bring the result area into view when writing starts, and again when it ends.
  useEffect(() => {
    if (isLoading || result || error !== null) scrollTo("script");
  }, [isLoading, result, error]);

  const apply = (values: Partial<ScriptInput>, submit = false) => {
    setPreset({ id: Date.now(), values, submit });
    if (!submit) scrollTo("brief");
  };

  const applyIdea = (idea: IdeaTemplate) =>
    apply({ ...idea.values, topic: idea.title[language], audience: idea.audience[language], keyMessage: "", language });

  const startAgain = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.getElementById("hero-topic")?.focus({ preventScroll: true });
  };

  const showScript = isLoading || result !== null || error !== null;

  return (
    <>
      <PaperSky idea={topic.trim() || example} paper={paperHex[platform === "youtube" ? "white" : platformOf(platform).paper]} />
      <Navbar />
      <main>
        <Hero
          topic={topic}
          onTopic={setTopic}
          onExample={setExample}
          platform={platform}
          onPlatform={setPlatform}
          onWrite={() => apply(quickBrief(topic.trim(), platform, language), true)}
          onDetails={() => apply(quickBrief(topic.trim(), platform, language))}
          isLoading={isLoading}
        />
        <FilmStrip />
        <IdeaGallery onUse={applyIdea} onOwn={startAgain} />

        <div className="desk on-ground py-20 md:py-28" style={{ "--paper": ground(platformOf(briefPlatform).paper) } as CSSProperties}>
          <div className="shell">
            <div id="brief" className="scroll-mt-24">
              <ScriptForm onGenerate={generate} isLoading={isLoading} preset={preset} onPlatformChange={setBriefPlatform} />
            </div>
            <div id="script" className="scroll-mt-24" aria-busy={isLoading}>
              {showScript && (
                <div className="pt-10">
                  {isLoading && <WritingState />}
                  {error !== null && input && (
                    <div role="alert" className="sheet p-6 sm:p-10">
                      <h2 className="title">{t("generation_failed")}</h2>
                      <p className="mt-4 max-w-[34rem] text-lg leading-snug">{t(error)}</p>
                      <button type="button" className="btn btn-ink mt-6" onClick={() => generate(input)}>{t("try_again_script")}</button>
                    </div>
                  )}
                  {result && input && <ScriptOutput result={result} input={input} />}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer id="close" className="on-ground relative z-[1] flex min-h-[100svh] flex-col justify-between pb-6 pt-28">
        <div className="shell">
          <h2 className="display stretch-ar max-w-[11ch]">{t("final_title")}</h2>
          <button type="button" className="btn btn-ink btn-lg mt-8" onClick={startAgain}>{t("final_cta")}</button>
        </div>
        <div className="shell flex flex-wrap items-center gap-x-8 gap-y-3">
          <p className="flex items-center gap-2 text-lg font-semibold tracking-tight" dir="ltr"><Mark className="h-7 w-7" /> ScriptForge</p>
          <p>{t("developed_by")} <a href="https://www.hassanaii.com" target="_blank" rel="noopener noreferrer" className="text-link font-semibold">{t("author")}</a></p>
        </div>
      </footer>
    </>
  );
}

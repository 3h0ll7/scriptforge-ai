import { useEffect, useState } from "react";
import { Copy } from "lucide-react";
import { toast } from "sonner";
import { useAppSettings } from "@/hooks/useAppSettings";
import { enhancePrompt, errorKey } from "@/lib/generateScript";
import type { ScriptInput } from "@/components/ScriptForm";
import type { ScriptResult } from "@/components/ScriptOutput";
import { dialogueText } from "@/lib/scriptText";

interface Props {
  input: ScriptInput;
  result: ScriptResult;
}

export default function VideoPromptBuilder({ input, result }: Props) {
  const { t } = useAppSettings();
  const [hook, setHook] = useState(result.hook.text);
  const [script, setScript] = useState(() => dialogueText(result));
  const [prompt, setPrompt] = useState("");
  const [isBuilding, setIsBuilding] = useState(false);

  useEffect(() => {
    setHook(result.hook.text);
    setScript(dialogueText(result));
    setPrompt("");
  }, [result]);

  const handleBuild = async () => {
    setIsBuilding(true);
    try {
      const sourceText = `${input.sourceText?.trim() ? `${input.sourceText.trim()}\n\n` : ""}${t("hook")}:\n${hook.trim()}\n\n${t("full_script")}:\n${script.trim()}`;
      const detailedPrompt = await enhancePrompt({
        ...input,
        sourceText,
        videoPrompt: `${t("build_video_from_script_instruction")}\n\n${hook.trim()}\n\n${script.trim()}`,
      });
      setPrompt(detailedPrompt);
    } catch (error) {
      toast.error(t(errorKey(error)));
    } finally {
      setIsBuilding(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      toast.success(t("copied"));
    } catch {
      toast.error(t("copy_failed"));
    }
  };

  return (
    <section className="sheet no-print p-6 sm:p-10 lg:p-14" aria-labelledby="prompt-title">
      <h3 id="prompt-title" className="title max-w-[20ch]">{t("video_prompt_builder")}</h3>
      <p className="mt-4 max-w-[38rem] text-lg leading-snug">{t("video_prompt_builder_help")}</p>

      <div className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div>
          <label htmlFor="video-hook" className="font-semibold">{t("hook_for_video")}</label>
          <textarea id="video-hook" dir="auto" rows={5} value={hook} onChange={(event) => setHook(event.target.value)} className="field field-box mt-2 resize-y" />
        </div>
        <div>
          <label htmlFor="video-script" className="font-semibold">{t("script_for_video")}</label>
          <textarea id="video-script" dir="auto" rows={9} value={script} onChange={(event) => setScript(event.target.value)} className="field field-box mt-2 resize-y" />
        </div>
      </div>

      <button type="button" className="btn btn-ink btn-lg mt-6 max-sm:w-full" disabled={isBuilding || !hook.trim() || !script.trim()} onClick={handleBuild}>
        {t(isBuilding ? "building_detailed_prompt" : "build_detailed_prompt")}
      </button>

      <div role="status">
        {prompt && (
          <div className="mt-10 bg-sheet-green p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label htmlFor="video-prompt" className="text-xl font-semibold">{t("detailed_video_prompt")}</label>
              <button type="button" className="btn btn-ink" onClick={handleCopy}><Copy aria-hidden="true" /> {t("copy")}</button>
            </div>
            <textarea id="video-prompt" dir="auto" rows={12} value={prompt} onChange={(event) => setPrompt(event.target.value)} className="field field-box mt-4 resize-y" />
          </div>
        )}
      </div>
    </section>
  );
}

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { ChevronDown, ImagePlus, X } from "lucide-react";
import { toast } from "sonner";
import { useAppSettings } from "@/hooks/useAppSettings";
import { durations, platformOf, platforms, scriptLanguages, sheet, tones, type Option, type Paper } from "@/lib/papers";

export interface ScriptInput {
  topic: string;
  platform: string;
  targetDuration: string;
  audience: string;
  tone: string;
  keyMessage: string;
  language: string;
  videoUrl?: string;
  sourceText?: string;
  imageDataUrl?: string;
  videoPrompt?: string;
}

export interface ScriptPreset {
  /** Changes on every request so the same preset can be applied twice. */
  id: number;
  values: Partial<ScriptInput>;
  /** Write the script straight away instead of only filling the brief. */
  submit?: boolean;
}

interface Props {
  onGenerate: (input: ScriptInput) => void;
  isLoading: boolean;
  preset?: ScriptPreset | null;
  onPlatformChange?: (platform: string) => void;
}

/** A word in the sentence that opens the system's own picker. */
function Pick({ id, label, options, value, onChange, paper }: {
  id: string;
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  paper: Paper;
}) {
  const { language } = useAppSettings();
  const current = options.find((o) => o.value === value) ?? options[0];
  return (
    <span className="pick" style={{ "--paper": sheet(paper) } as CSSProperties}>
      <span aria-hidden="true">{(current.phrase ?? current.label)[language]}</span>
      <ChevronDown strokeWidth={3} aria-hidden="true" />
      <select id={id} aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label[language]}</option>)}
      </select>
    </span>
  );
}

export default function ScriptForm({ onGenerate, isLoading, preset, onPlatformChange }: Props) {
  const { t, language } = useAppSettings();
  const [form, setForm] = useState<ScriptInput>({
    topic: "",
    platform: "youtube",
    targetDuration: "5min",
    audience: "",
    tone: "educational",
    keyMessage: "",
    language,
    videoUrl: "",
    sourceText: "",
    imageDataUrl: "",
    videoPrompt: "",
  });
  const fileRef = useRef<HTMLInputElement>(null);
  const topicRef = useRef<HTMLTextAreaElement>(null);
  const appliedPreset = useRef<number | null>(null);

  useEffect(() => {
    if (!preset || appliedPreset.current === preset.id) return;
    appliedPreset.current = preset.id;
    const next = { ...form, ...preset.values };
    setForm(next);
    if (preset.submit && next.topic.trim()) onGenerate(next);
    else topicRef.current?.focus({ preventScroll: true });
  }, [preset, form, onGenerate]);

  useEffect(() => onPlatformChange?.(form.platform), [form.platform, onPlatformChange]);

  // The script follows the page language until the visitor picks another.
  useEffect(() => setForm((f) => (f.language === "both" ? f : { ...f, language })), [language]);

  useEffect(() => {
    const field = topicRef.current;
    if (!field) return;
    field.style.height = "auto";
    field.style.height = `${field.scrollHeight}px`;
  }, [form.topic, language]);

  const update = (key: keyof ScriptInput, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const handleImage = (file?: File) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return toast.error(t("image_too_large"));
    const reader = new FileReader();
    reader.onload = () => update("imageDataUrl", String(reader.result));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.topic.trim()) return;
    onGenerate(form);
  };

  const pick = (key: "platform" | "targetDuration" | "tone" | "language", label: string, options: Option[], paper: Paper) => (
    <Pick id={`brief-${key}`} label={t(label)} options={options} value={form[key]} onChange={(v) => update(key, v)} paper={paper} />
  );
  const length = pick("targetDuration", "duration", durations, "blue");
  const tone = pick("tone", "tone", tones, "pink");
  const platform = pick("platform", "platform", platforms, platformOf(form.platform).paper);
  const speech = pick("language", "language", scriptLanguages, "green");

  return (
    <form onSubmit={handleSubmit} className="sheet p-6 sm:p-10 lg:p-14" aria-labelledby="brief-title">
      <h2 id="brief-title" className="stretch-ar text-xl font-semibold tracking-tight">{t("brief_title")}</h2>

      <div className="sentence mt-5">
        {language === "ar" ? (
          <>{t("brief_write")} {length} {t("brief_tone_pre")} {tone} {t("brief_script_for")} {platform} {t("brief_in")} {speech} {t("brief_about")}</>
        ) : (
          <>{t("brief_write")} {length} {tone} {t("brief_script_for")} {platform} {t("brief_in")} {speech} {t("brief_about")}</>
        )}
        <label htmlFor="script-topic" className="sr-only">{t("topic")}</label>
        <textarea
          ref={topicRef}
          id="script-topic"
          required
          rows={1}
          value={form.topic}
          onChange={(e) => update("topic", e.target.value.replace(/\n/g, " "))}
          placeholder={t("topic_placeholder")}
          className="field mt-2 block resize-none overflow-hidden !text-[length:inherit] !font-semibold leading-tight tracking-[inherit] placeholder:font-light"
        />
      </div>

      <div className="mt-10 grid gap-x-10 gap-y-7 md:grid-cols-2">
        <div>
          <label htmlFor="script-audience" className="font-semibold">{t("target_audience")}</label>
          <input id="script-audience" value={form.audience} onChange={(e) => update("audience", e.target.value)} placeholder={t("audience_placeholder")} className="field" />
        </div>
        <div>
          <label htmlFor="script-message" className="font-semibold">{t("key_message")}</label>
          <input id="script-message" value={form.keyMessage} onChange={(e) => update("keyMessage", e.target.value)} placeholder={t("key_message_placeholder")} className="field" />
        </div>
      </div>

      <details className="group mt-9" open={!!(form.videoUrl || form.sourceText || form.imageDataUrl) || undefined}>
        <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold [&::-webkit-details-marker]:hidden">
          <ChevronDown className="h-5 w-5 -rotate-90 transition-transform group-open:rotate-0 rtl:rotate-90 rtl:group-open:rotate-0" aria-hidden="true" />
          {t("attachments")}
        </summary>
        <p className="mt-1 max-w-[36rem]">{t("attachments_help")}</p>
        <div className="mt-5 grid gap-x-10 gap-y-7 md:grid-cols-2">
          <div>
            <label htmlFor="script-link" className="font-semibold">{t("video_link")}</label>
            <input id="script-link" type="url" dir="ltr" value={form.videoUrl} onChange={(e) => update("videoUrl", e.target.value)} placeholder="https://youtube.com/watch?v=" className="field rtl:text-end" />
            <input ref={fileRef} id="script-image" type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-label={t("upload_image")} onChange={(e) => handleImage(e.target.files?.[0])} />
            <div className="mt-6 flex items-center gap-4">
              {form.imageDataUrl ? (
                <>
                  <img src={form.imageDataUrl} alt={t("attached_image")} className="h-20 w-20 object-cover" />
                  <button type="button" className="btn btn-line" onClick={() => { update("imageDataUrl", ""); if (fileRef.current) fileRef.current.value = ""; }}>
                    <X aria-hidden="true" /> {t("remove")}
                  </button>
                </>
              ) : (
                <button type="button" className="btn btn-line" onClick={() => fileRef.current?.click()}>
                  <ImagePlus aria-hidden="true" /> {t("upload_image")}
                </button>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="script-source" className="font-semibold">{t("source_text")}</label>
            <textarea id="script-source" rows={5} value={form.sourceText} onChange={(e) => update("sourceText", e.target.value)} className="field field-box mt-2 resize-y" />
          </div>
        </div>
      </details>

      <button type="submit" className="btn btn-ink btn-lg mt-9 max-sm:w-full" disabled={isLoading || !form.topic.trim()}>
        {isLoading ? t("generating_script") : t("write_script")}
      </button>
    </form>
  );
}

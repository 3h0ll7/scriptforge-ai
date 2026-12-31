import { useEffect, useRef, useState, type FormEvent } from "react";
import { useAppSettings } from "@/hooks/useAppSettings";
import { ideaTemplates } from "@/lib/ideaTemplates";
import { platforms, sheet } from "@/lib/papers";

interface Props {
  topic: string;
  onTopic: (topic: string) => void;
  /** The idea to show on the lead page while the visitor has not typed. */
  onExample: (example: string) => void;
  platform: string;
  onPlatform: (platform: string) => void;
  onWrite: () => void;
  onDetails: () => void;
  isLoading: boolean;
}

/** Types example ideas into the placeholder until the visitor takes over. */
function useTypedExample(paused: boolean, first: string, language: "en" | "ar") {
  const [text, setText] = useState(first);

  useEffect(() => {
    if (paused) return;
    const ideas = [first, ...["travel", "home-workout", "budget"].map((id) => ideaTemplates.find((i) => i.id === id)!.title[language])];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(first);
      return;
    }
    let idea = 0;
    let length = first.length;
    let direction = -1;
    let timer = window.setTimeout(step, 4200);
    setText(first);

    function step() {
      length += direction;
      setText(ideas[idea].slice(0, Math.max(0, length)));
      let wait = direction < 0 ? 18 : 48;
      if (length <= 0) {
        idea = (idea + 1) % ideas.length;
        direction = 1;
        wait = 260;
      } else if (direction > 0 && length >= ideas[idea].length) {
        direction = -1;
        wait = 3800;
      }
      timer = window.setTimeout(step, wait);
    }
    return () => window.clearTimeout(timer);
  }, [paused, first, language]);

  return text;
}

export default function Hero({ topic, onTopic, onExample, platform, onPlatform, onWrite, onDetails, isLoading }: Props) {
  const { t, language } = useAppSettings();
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const [focused, setFocused] = useState(false);
  const example = useTypedExample(focused || topic !== "", t("topic_placeholder"), language);

  useEffect(() => onExample(example), [example, onExample]);

  // Browsers without `field-sizing` need the height set by hand.
  useEffect(() => {
    const field = fieldRef.current;
    if (!field || CSS.supports?.("field-sizing", "content")) return;
    field.style.height = "auto";
    field.style.height = `${field.scrollHeight}px`;
  }, [topic, example]);

  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    if (topic.trim()) onWrite();
    else fieldRef.current?.focus();
  };

  return (
    <section id="top" className="hero on-ground">
      <form className="shell" onSubmit={submit}>
        <div className="hero-field">
          <h1 className="display">
            <label htmlFor="hero-topic" className="stretch-ar [--stretch:34]">{t("hero_title")}</label>
          </h1>
          <div className={`display tracking-[-0.045em] rtl:tracking-normal ${topic.length > 60 ? "!text-[clamp(1.6rem,3.6vw,3.2rem)]" : ""}`}>
            <textarea
              ref={fieldRef}
              id="hero-topic"
              className="hero-topic"
              rows={1}
              maxLength={220}
              value={topic}
              placeholder={example || " "}
              onChange={(e) => onTopic(e.target.value.replace(/\n/g, " "))}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  submit();
                }
              }}
            />
          </div>
          <div className="mt-4 max-w-[46rem]">
            <div className="hero-line" />
            <fieldset>
              <legend className="sr-only">{t("hero_platform")}</legend>
              <div className="tabs">
                {platforms.map((option) => (
                  <label key={option.value} className="tab" style={{ "--paper": sheet(option.paper) } as React.CSSProperties}>
                    <input
                      type="radio"
                      name="hero-platform"
                      value={option.value}
                      checked={platform === option.value}
                      onChange={() => onPlatform(option.value)}
                    />
                    <span>{option.label[language]}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <button type="submit" className="btn btn-ink btn-lg" disabled={isLoading}>{t("write_script")}</button>
          <button type="button" className="text-link min-h-11 font-medium" onClick={onDetails}>{t("more_details")}</button>
        </div>
        <p className="mt-6 max-w-[26rem] text-lg leading-snug">{t("hero_sub")}</p>
      </form>
    </section>
  );
}

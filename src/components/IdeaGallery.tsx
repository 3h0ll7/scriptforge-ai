import { useEffect, useState } from "react";
import { motion, AnimatePresence, MotionConfig, type MotionStyle } from "framer-motion";
import IdeaPoster from "@/components/IdeaPoster";
import { useAppSettings } from "@/hooks/useAppSettings";
import { ideaTemplates, type IdeaTemplate } from "@/lib/ideaTemplates";
import { justify } from "@/lib/justify";
import { durations, labelOf, platformOf, platforms, sheet } from "@/lib/papers";

/** Breaks a headline into poster lines, keeping a number with its noun in longer ones. */
const posterLines = (headline: string) => {
  const words = headline.split(" ");
  return words.length > 2 ? [words[0], words.slice(1).join(" ")] : words;
};

const OWN_RATIO = 9 / 16;

function useWide() {
  const [wide, setWide] = useState(() => window.innerWidth >= 1000);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1000px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return wide;
}

interface Props {
  onUse: (idea: IdeaTemplate) => void;
  onOwn: () => void;
}

export default function IdeaGallery({ onUse, onOwn }: Props) {
  const { t, language } = useAppSettings();
  const [filter, setFilter] = useState("all");
  const wide = useWide();
  const ideas = ideaTemplates.filter((idea) => filter === "all" || idea.values.platform === filter);
  const frames = justify([...ideas.map((idea) => platformOf(idea.values.platform).ratio), OWN_RATIO], wide ? 4 : 2.9);
  const filters = [{ value: "all", label: t("all"), paper: undefined }, ...platforms.map((p) => ({ value: p.value, label: p.label[language], paper: p.paper }))];

  return (
    <section id="ideas" className="on-ground relative z-[2] bg-ground py-20 md:py-28" aria-labelledby="ideas-title">
      <div className="shell">
        <h2 id="ideas-title" className="title stretch-ar max-w-[18ch]">{t("ideas_title")}</h2>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <p className="max-w-[34rem] text-lg leading-snug">{t("ideas_sub")}</p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("filter_by_platform")}>
            {filters.map(({ value, label, paper }) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
                style={filter !== value ? { background: `hsl(${sheet(paper ?? "white")})` } : undefined}
                className={`btn !min-h-11 !px-4 !py-1.5 ${filter === value ? "!bg-sheet-ink !text-sheet-white dark:ring-2 dark:ring-white" : "hover:brightness-90"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <MotionConfig reducedMotion="user" transition={{ type: "spring", duration: 0.55, bounce: 0.12 }}>
          <div className="wall mt-10">
            <AnimatePresence initial={false} mode="popLayout">
              {ideas.map((idea, i) => {
                const platform = platformOf(idea.values.platform);
                const lines = posterLines(idea.headline[language]);
                return (
                  <motion.button
                    key={idea.id}
                    layout="position"
                    exit={{ opacity: 0, scale: 0.9 }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    type="button"
                    className="poster"
                    data-wide={platform.ratio > 1}
                    onClick={() => onUse(idea)}
                    style={{
                      "--ratio": platform.ratio,
                      "--share": frames[i].share,
                      "--gaps": frames[i].gaps,
                      "--paper": sheet(platform.paper),
                      "--longest": Math.max(4.4, ...lines.map((l) => l.length)),
                      "--cap": platform.ratio > 1 ? "25cqh" : "17.5cqh",
                    } as MotionStyle}
                  >
                    <IdeaPoster id={idea.id} />
                    <span className="poster-head stretch-ar" aria-hidden="true">
                      {lines.map((line) => <span key={line} className="block whitespace-nowrap">{line}</span>)}
                    </span>
                    <span className="poster-foot">
                      {idea.title[language]}
                      <span className="mt-1 block text-sm font-normal"><bdi>{platform.label[language]}</bdi>{language === "ar" ? "، " : ", "}<bdi>{labelOf(durations, idea.values.targetDuration, language)}</bdi></span>
                    </span>
                  </motion.button>
                );
              })}
              <motion.button
                key="own"
                layout="position"
                type="button"
                className="poster"
                data-wide={false}
                onClick={onOwn}
                style={{ "--ratio": OWN_RATIO, "--share": frames[ideas.length].share, "--gaps": frames[ideas.length].gaps, "--paper": sheet("cherry"), "--longest": 5, "--cap": "17.5cqh" } as MotionStyle}
              >
                <IdeaPoster id="own" />
                <span className="poster-head stretch-ar" aria-hidden="true">
                  {t("own_idea").split(" ").map((word) => <span key={word} className="block whitespace-nowrap">{word}</span>)}
                </span>
                <span className="poster-foot">{t("own_idea_cta")}</span>
              </motion.button>
            </AnimatePresence>
          </div>
        </MotionConfig>
      </div>
    </section>
  );
}

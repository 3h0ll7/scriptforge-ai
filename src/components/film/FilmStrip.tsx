import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useAppSettings } from "@/hooks/useAppSettings";
import { ground, type Paper } from "@/lib/papers";
import { sampleScenes, sampleTitle } from "@/lib/sampleScript";
import { Cover, shots } from "@/components/film/shots";

const COUNT = sampleScenes.length;
/** Share of each scene's scroll spent sliding its page in. */
const TURN = 0.42;
/** A little scroll on the title page before the first scene arrives. */
const LEAD_IN = 0.45;

const clock = (seconds: number) => `0:${String(Math.floor(seconds)).padStart(2, "0")}`;

function Page({ index, at, under, children }: { index: number; at: MotionValue<number>; under: Paper; children: React.ReactNode }) {
  const paper = sampleScenes[index].paper;
  const arrive = (value: number) => {
    const t = Math.min(1, Math.max(0, (value - index) / TURN));
    return 1 - (1 - t) ** 3;
  };
  const y = useTransform(at, (v) => `${(1 - arrive(v)) * 104}%`);
  const rotate = useTransform(at, (v) => (1 - arrive(v)) * (index % 2 ? -5 : 5));
  const ink = useTransform(at, (v) => Math.max(0, (arrive(v) - 0.72) / 0.28));
  const visibility = useTransform(at, (v) => (v <= index ? "hidden" : "visible"));

  return (
    <motion.div
      className="film-sheet on-ground"
      style={{ y, rotate, visibility, "--paper": ground(paper), "--under": ground(under) } as never}
    >
      <motion.div className="film-copy" style={{ opacity: ink }}>{children}</motion.div>
    </motion.div>
  );
}

export default function FilmStrip() {
  const { t, language } = useAppSettings();
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(-1);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const at = useTransform(scrollYProgress, (p) => p * (COUNT + LEAD_IN) - LEAD_IN);

  const draw = (value: number) => {
    // The cut lands when the new page covers most of the old one.
    const scene = value < 0.12 ? -1 : Math.min(COUNT - 1, Math.floor(value - 0.12));
    setActive(scene);
    const current = Math.min(COUNT - 1, Math.max(0, Math.floor(value)));
    const { start, end } = sampleScenes[current];
    const seconds = start + (end - start) * Math.min(1, Math.max(0, value - current));
    if (clockRef.current) clockRef.current.textContent = clock(seconds);
    barRef.current?.querySelectorAll<HTMLElement>("b").forEach((bar, i) => {
      bar.style.setProperty("--fill", String(Math.min(1, Math.max(0, value - i))));
    });
  };
  useMotionValueEvent(at, "change", draw);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- first paint only
  useEffect(() => draw(at.get()), []);

  const jump = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const room = section.offsetHeight - window.innerHeight;
    const progress = (index + 0.55 + LEAD_IN) / (COUNT + LEAD_IN);
    window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY + room * progress, behavior: "smooth" });
  };

  const Shot = shots[Math.max(0, active)];

  return (
    <section id="example" ref={sectionRef} className="film" aria-labelledby="film-title">
      <div className="film-stage on-ground">
        <div className="film-sheet" style={{ "--paper": ground("white"), "--under": "var(--sky-low)" } as CSSProperties}>
          <div className="film-copy">
            <h2 id="film-title" className="display stretch-ar">{t("film_title")}</h2>
            <p className="max-w-[26rem] text-xl leading-snug max-md:text-base">{t("film_sub")}</p>
          </div>
        </div>

        {sampleScenes.map((scene, i) => (
          <Page key={scene.start} index={i} at={at} under={i ? sampleScenes[i - 1].paper : "white"}>
            <h3 className="text-lg font-medium tracking-normal">
              <span className="tnum" dir="ltr">{clock(scene.start)}</span>
              <span className="ms-3">{scene.name[language]}</span>
            </h3>
            <p className="text-[clamp(1.45rem,4.3vw,4rem)] font-semibold leading-[1.08] tracking-[-0.04em] rtl:leading-[1.4] rtl:tracking-normal">
              {scene.say[language]}
            </p>
            <dl className="grid max-w-[30rem] grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-1.5 text-lg leading-snug max-md:text-[0.9375rem]">
              <dt className="font-semibold">{t("you_show")}</dt>
              <dd>{scene.show[language]}</dd>
              {scene.broll && (
                <>
                  <dt className="font-semibold">{t("b_roll")}</dt>
                  <dd>{scene.broll[language]}</dd>
                </>
              )}
            </dl>
          </Page>
        ))}

        <div className="film-frame" style={{ "--cover-track": language === "ar" ? "0" : "-0.05em" } as CSSProperties}>
          {active < 0 ? <Cover title={sampleTitle[language]} /> : <Shot key={active} />}
          <span ref={clockRef} dir="ltr" className="tnum absolute bottom-4 end-4 rounded-full bg-black px-3 py-1 text-base font-semibold text-white">0:00</span>
        </div>

        <div ref={barRef} className="film-bar" role="group" aria-label={t("film_timeline")}>
          {sampleScenes.map((scene, i) => (
            <button
              key={scene.start}
              type="button"
              className="film-seg"
              style={{ flex: scene.end - scene.start }}
              onClick={() => jump(i)}
              aria-label={`${clock(scene.start)} ${scene.name[language]}`}
              aria-current={active === i ? "step" : undefined}
            >
              <span className={`block truncate leading-tight ${active === i ? "font-bold" : ""}`} dir="auto">{scene.name[language]}</span>
              <i><b /></i>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState, type CSSProperties } from "react";
import { useAppSettings } from "@/hooks/useAppSettings";
import { sheet, type Paper } from "@/lib/papers";

const pile: Paper[] = ["blue", "pink", "yellow", "green", "goldenrod", "salmon"];

export default function WritingState() {
  const { t } = useAppSettings();
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const started = Date.now();
    const timer = window.setInterval(() => setSeconds(Math.floor((Date.now() - started) / 1000)), 500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="grid items-center gap-10 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
      <div>
        <h2 role="status" className="title">{t("generating_script")}</h2>
        <p className="tnum mt-4 text-6xl font-light" dir="ltr" aria-hidden="true">
          <span className="block rtl:text-end">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</span>
        </p>
        <p className="mt-4 max-w-[26rem] text-lg leading-snug">{t("generating_note")}</p>
      </div>
      <div className="px-8" aria-hidden="true">
        <div className="pile">
          {pile.map((paper, i) => (
            <span key={paper} className="sheet" style={{ "--paper": sheet(paper), "--i": i, "--r": `${[-5, 3, -2, 6, -4, 2][i]}deg` } as CSSProperties} />
          ))}
        </div>
      </div>
    </div>
  );
}

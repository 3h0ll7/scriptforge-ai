import { useEffect, useRef, useState } from "react";
import { useAppSettings } from "@/hooks/useAppSettings";
import type { PaperScene } from "@/lib/paperScene";

interface Props {
  idea: string;
  /** Hex colour of the lead page. */
  paper: string;
}

const HERO = "top";
const CLOSE = "close";

export default function PaperSky({ idea, paper }: Props) {
  const { theme, language, t } = useAppSettings();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<PaperScene | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    let cancelled = false;
    let stop = () => {};

    const start = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const { createPaperScene } = await import("@/lib/paperScene");
      if (cancelled) return;
      const scene = createPaperScene(canvas, still);
      sceneRef.current = scene;

      const onScroll = () => {
        const vh = window.innerHeight;
        const hero = document.getElementById(HERO)?.getBoundingClientRect();
        const close = document.getElementById(CLOSE)?.getBoundingClientRect();
        const heroVisible = !!hero && hero.bottom > 0;
        const closeVisible = !!close && close.top < vh;
        scene.setActive(heroVisible || closeVisible);
        if (closeVisible) {
          scene.setLeave(0);
          scene.setBind(Math.min(1, Math.max(0, (vh * 0.85 - close.top) / (vh * 0.7))));
        } else {
          scene.setBind(0);
          scene.setLeave(hero ? Math.min(1, Math.max(0, -hero.top / vh)) : 0);
        }
      };
      const onPointer = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        scene.point((event.clientX / window.innerWidth) * 2 - 1, 1 - (event.clientY / window.innerHeight) * 2);
      };
      const onResize = () => scene.resize();

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("resize", onResize);
      onScroll();
      stop = () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("resize", onResize);
        scene.dispose();
        sceneRef.current = null;
      };
      setStatus("ready");
    };

    // Without WebGL the page keeps a flat lead sheet instead.
    start().catch(() => !cancelled && setStatus("failed"));
    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  const slug = t(theme === "dark" ? "slug_night" : "slug_day");

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    scene.setRtl(language === "ar");
    scene.setLead({
      slug,
      idea,
      rtl: language === "ar",
      beats: [
        ["0:00", t("beat_hook"), t("beat_hook_note")],
        ["0:03", t("beat_points"), t("beat_points_note")],
        ["0:50", t("beat_cta"), t("beat_cta_note")],
      ],
    });
    scene.gust(0.07);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `t` changes with `language`
  }, [status, idea, language, slug]);

  useEffect(() => sceneRef.current?.setNight(theme === "dark"), [status, theme]);
  useEffect(() => sceneRef.current?.setPaper(paper), [status, paper]);

  return (
    <div className="sky no-print" aria-hidden="true">
      {status === "failed" ? (
        <div className="sheet sky-fallback page-type" style={{ background: paper }}>
          <p className="text-sm font-bold">{slug}</p>
          <p className="mt-6 text-3xl font-bold leading-tight">{idea}</p>
        </div>
      ) : (
        <canvas ref={canvasRef} data-ready={status === "ready"} />
      )}
    </div>
  );
}

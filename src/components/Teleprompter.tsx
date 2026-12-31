import { useCallback, useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { FlipHorizontal2, Pause, Play, X } from "lucide-react";
import { useAppSettings } from "@/hooks/useAppSettings";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  lines: string[];
}

export default function Teleprompter({ open, onClose, title, lines }: Props) {
  const { t } = useAppSettings();
  const textRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(5);
  const [size, setSize] = useState(60);
  const [mirror, setMirror] = useState(false);

  useEffect(() => {
    if (!open) setPlaying(false);
  }, [open]);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let before = performance.now();
    let position = textRef.current?.scrollTop ?? 0;
    const roll = (now: number) => {
      const text = textRef.current;
      if (!text) return;
      // Follow the reader if they scroll by hand while it runs.
      if (Math.abs(text.scrollTop - position) > 4) position = text.scrollTop;
      position += ((now - before) / 1000) * speed * size * 0.16;
      before = now;
      text.scrollTop = position;
      if (position >= text.scrollHeight - text.clientHeight - 1) return setPlaying(false);
      frame = requestAnimationFrame(roll);
    };
    frame = requestAnimationFrame(roll);
    return () => cancelAnimationFrame(frame);
  }, [playing, speed, size]);

  const toggle = useCallback(() => setPlaying((p) => !p), []);

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Content
          className="prompter"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            if (textRef.current) textRef.current.scrollTop = 0;
            document.getElementById("prompter-play")?.focus();
          }}
          onKeyDown={(e) => {
            const target = e.target as HTMLElement;
            if (e.code === "Space" && !["BUTTON", "INPUT"].includes(target.tagName)) {
              e.preventDefault();
              toggle();
            }
          }}
        >
          <Dialog.Title className="sr-only">{t("prompter")}: {title}</Dialog.Title>
          <div className="relative min-h-0">
            <div ref={textRef} tabIndex={0} className="prompter-text h-full" data-mirror={mirror} style={{ fontSize: `clamp(1.75rem, ${size / 13}vw, ${size * 1.5}px)` }}>
              <div>{lines.map((line, i) => <p key={i} dir="auto" className="mb-[0.9em]">{line}</p>)}</div>
            </div>
            {/* The reading line: keep your eyes here. */}
            <span className="pointer-events-none absolute start-0 top-[34vh] h-14 w-3 bg-sheet-cherry sm:w-5" aria-hidden="true" />
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 bg-sheet-yellow px-4 py-3 text-sheet-ink sm:px-6">
            <button id="prompter-play" type="button" className="btn btn-ink !outline-sheet-ink" onClick={toggle}>
              {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" className="rtl:-scale-x-100" />}
              {t(playing ? "pause" : "play")}
            </button>
            <label className="flex items-center gap-3 font-medium">
              {t("speed")}
              <input id="prompter-speed" type="range" min={1} max={12} value={speed} onChange={(e) => setSpeed(+e.target.value)} className="w-24 accent-black sm:w-32" />
            </label>
            <label className="flex items-center gap-3 font-medium">
              {t("text_size")}
              <input id="prompter-size" type="range" min={34} max={96} value={size} onChange={(e) => setSize(+e.target.value)} className="w-24 accent-black sm:w-32" />
            </label>
            <button type="button" className={`btn ${mirror ? "btn-ink" : ""} !outline-sheet-ink`} aria-pressed={mirror} onClick={() => setMirror(!mirror)}>
              <FlipHorizontal2 aria-hidden="true" /> {t("mirror")}
            </button>
            <Dialog.Description className="max-lg:sr-only">{t("prompter_help")}</Dialog.Description>
            <Dialog.Close className="btn ms-auto !outline-sheet-ink"><X aria-hidden="true" /> {t("close")}</Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

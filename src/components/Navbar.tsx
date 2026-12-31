import { Moon, Sun } from "lucide-react";
import { useAppSettings } from "@/hooks/useAppSettings";

const links = [
  { href: "#example", key: "nav_example" },
  { href: "#ideas", key: "nav_ideas" },
];

export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M9 7 27 3l3 21-18 4z" fill="hsl(var(--sheet-cherry))" />
      <path d="M6 6h19v22H6z" fill="hsl(var(--sheet-yellow))" />
      <path d="m2 8 19-2 2 22-19 2z" fill="hsl(var(--sheet-ink))" />
      <path d="m7 14 10-1M7.5 18.5l10.5-1M8 23l6-.6" stroke="hsl(var(--sheet-white))" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export default function Navbar() {
  const { theme, setTheme, language, setLanguage, t } = useAppSettings();
  const day = theme === "light";

  return (
    <header className="no-print pointer-events-none fixed inset-x-0 top-0 z-50 py-3 sm:py-4">
      <a href="#brief" className="btn btn-ink pointer-events-auto absolute start-4 top-3 -translate-y-24 focus:translate-y-0">{t("skip")}</a>
      <div className="shell flex items-start justify-between gap-2 [&>*]:pointer-events-auto">
        <a href="#top" className="flex h-11 items-center gap-2 rounded-full bg-sheet-white pe-4 ps-2 text-lg font-semibold tracking-tight text-sheet-ink" dir="ltr">
          <Mark className="h-7 w-7" />
          <span className="max-[359px]:sr-only">ScriptForge</span>
        </a>

        <div className="flex h-11 items-center rounded-full bg-sheet-white text-[0.9375rem] font-medium text-sheet-ink">
          <nav aria-label={t("nav_label")} className="hidden items-center ps-2 md:flex">
            {links.map(({ href, key }) => (
              <a key={key} href={href} className="rounded-full px-3 py-2 hover:bg-sheet-yellow">{t(key)}</a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setTheme(day ? "dark" : "light")}
            aria-label={`${t("theme")}: ${t(day ? "light" : "dark")}`}
            className="flex h-11 items-center gap-2 rounded-full px-3 hover:bg-sheet-yellow"
          >
            {day ? <Sun className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" /> : <Moon className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />}
            <span className="hidden sm:inline">{t(day ? "light" : "dark")}</span>
          </button>
          <button
            type="button"
            lang={language === "en" ? "ar" : "en"}
            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
            className="flex h-11 items-center rounded-full px-3 hover:bg-sheet-yellow"
          >
            {language === "en" ? "العربية" : "English"}
          </button>
          <a href="#brief" className="flex h-11 items-center whitespace-nowrap rounded-full bg-sheet-ink px-4 text-sheet-white transition-colors hover:bg-sheet-yellow hover:text-sheet-ink max-[430px]:hidden">
            {t("nav_write")}
          </a>
        </div>
      </div>
    </header>
  );
}

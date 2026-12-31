import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useAppSettings } from "@/hooks/useAppSettings";

export default function NotFound() {
  const location = useLocation();
  const { t } = useAppSettings();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="shell on-ground flex min-h-screen flex-col items-start justify-center gap-8">
      <h1 className="display max-w-[14ch]">{t("lost_title")}</h1>
      <a href="/" className="btn btn-ink btn-lg">{t("lost_cta")}</a>
    </main>
  );
}

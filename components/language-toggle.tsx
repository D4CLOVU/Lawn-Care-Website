import type { Lang } from "@/config/site.config";
import { cn } from "@/lib/utils";

export function LanguageToggle({
  lang,
  onChange,
}: {
  lang: Lang;
  onChange: (lang: Lang) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Language / Idioma"
      className="inline-flex shrink-0 items-center rounded-full border border-green-700 bg-white p-0.5 text-sm font-bold"
    >
      <button
        type="button"
        onClick={() => onChange("en")}
        aria-pressed={lang === "en"}
        className={cn(
          "rounded-full px-3 py-1.5 transition-colors",
          lang === "en" ? "bg-green-700 text-white" : "text-green-800",
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange("es")}
        aria-pressed={lang === "es"}
        className={cn(
          "rounded-full px-3 py-1.5 transition-colors",
          lang === "es" ? "bg-green-700 text-white" : "text-green-800",
        )}
      >
        ES
      </button>
    </div>
  );
}

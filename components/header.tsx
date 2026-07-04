import { TEXT, type Lang } from "@/config/site.config";
import { LanguageToggle } from "@/components/language-toggle";

export function Header({
  lang,
  onChangeLang,
}: {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}) {
  const t = TEXT[lang];

  return (
    <header className="sticky top-0 z-50 border-b border-green-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <span className="text-lg font-extrabold tracking-tight text-green-900 sm:text-xl">
          {t.businessName}
        </span>
        <LanguageToggle lang={lang} onChange={onChangeLang} />
      </div>
    </header>
  );
}

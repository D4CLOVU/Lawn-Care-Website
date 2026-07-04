import { TEXT, CONTACT, NEIGHBORHOODS, type Lang } from "@/config/site.config";
import { Container } from "@/components/ui/container";
import { telHref } from "@/lib/utils";

export function Footer({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="bg-green-950 py-12 text-green-50">
      <Container className="text-center">
        <span className="text-lg font-extrabold">{t.businessName}</span>
        <p className="mt-1 text-sm text-green-200">{t.tagline}</p>

        <a
          href={telHref(CONTACT.phoneRaw)}
          className="mt-4 inline-block text-lg font-bold text-white underline decoration-green-500 underline-offset-4"
        >
          {t.footerCallLabel}: {CONTACT.phoneDisplay}
        </a>

        <h3 className="mt-8 text-xs font-semibold tracking-[0.2em] text-green-400 uppercase">
          {t.footerAreasHeading}
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-green-200">
          {NEIGHBORHOODS.join(" · ")}
        </p>

        <p className="mt-8 text-xs text-green-400">
          &copy; {year} {t.businessName}
        </p>
      </Container>
    </footer>
  );
}

import { TEXT, type Lang } from "@/config/site.config";
import { Container } from "@/components/ui/container";

export function About({ lang }: { lang: Lang }) {
  const t = TEXT[lang];

  return (
    <section aria-label="About" className="bg-white py-16 sm:py-24">
      <Container className="max-w-2xl text-center">
        <h2 className="text-2xl font-extrabold text-green-950 sm:text-3xl">{t.aboutHeading}</h2>
        <div className="mt-5 space-y-4">
          {t.aboutParagraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-gray-700 sm:text-lg">
              {paragraph}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}

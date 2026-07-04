import { TEXT, GALLERY, type Lang } from "@/config/site.config";
import { Container } from "@/components/ui/container";

export function Gallery({ lang }: { lang: Lang }) {
  const t = TEXT[lang];

  return (
    <section id="gallery" aria-label="Gallery" className="bg-green-50 py-14 sm:py-20">
      <Container>
        <h2 className="text-center text-2xl font-extrabold text-green-950 sm:text-3xl">
          {t.galleryHeading}
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
          {GALLERY.map((image) => (
            // eslint-disable-next-line @next/next/no-img-element -- static local placeholder SVGs, swapped for real photos later
            <img
              key={image.src}
              src={image.src}
              alt={image.alt[lang]}
              className="aspect-4/3 w-full rounded-xl object-cover"
              loading="lazy"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

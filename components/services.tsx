import { TEXT, SERVICES, type Lang } from "@/config/site.config";
import { Container } from "@/components/ui/container";

export function Services({ lang }: { lang: Lang }) {
  const t = TEXT[lang];

  return (
    <section id="services" aria-label="Services" className="bg-white py-16 sm:py-24">
      <Container>
        <h2 className="text-center text-2xl font-extrabold text-green-950 sm:text-3xl">
          {t.servicesHeading}
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <div
              key={service.name.en}
              className="flex items-center justify-between gap-4 rounded-xl border border-green-100 bg-green-50/50 p-5"
            >
              <div>
                <h3 className="text-lg font-bold text-green-950">{service.name[lang]}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  {service.description[lang]}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-green-700 px-3 py-1.5 text-sm font-bold text-white">
                {service.price[lang]}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">{t.servicesNote}</p>
      </Container>
    </section>
  );
}

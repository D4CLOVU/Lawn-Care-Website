import { Phone, MessageCircle } from "lucide-react";
import { TEXT, CONTACT, type Lang } from "@/config/site.config";
import { telHref, smsHref } from "@/lib/utils";

export function Hero({ lang }: { lang: Lang }) {
  const t = TEXT[lang];

  return (
    <section className="bg-green-50 px-4 pt-8 pb-10 sm:pt-14 sm:pb-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl leading-tight font-extrabold text-green-950 sm:text-5xl">
          {t.heroHeadline}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-gray-700 sm:mt-4 sm:text-xl">
          {t.heroSubheadline}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center">
          <a
            href={telHref(CONTACT.phoneRaw)}
            className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-4 text-lg font-bold text-white shadow-sm transition-colors hover:bg-green-800 active:bg-green-900"
          >
            <Phone className="size-6 shrink-0" aria-hidden="true" />
            {t.callButton} · {CONTACT.phoneDisplay}
          </a>
          <a
            href={smsHref(CONTACT.phoneRaw)}
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-green-700 bg-white px-6 py-4 text-lg font-bold text-green-800 transition-colors hover:bg-green-100 active:bg-green-200"
          >
            <MessageCircle className="size-6 shrink-0" aria-hidden="true" />
            {t.textButton}
          </a>
        </div>
      </div>
    </section>
  );
}

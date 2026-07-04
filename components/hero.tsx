import { Phone, MessageCircle } from "lucide-react";
import { TEXT, CONTACT, type Lang } from "@/config/site.config";
import { telHref, smsHref } from "@/lib/utils";

export function Hero({ lang }: { lang: Lang }) {
  const t = TEXT[lang];

  return (
    <section className="bg-green-50 px-4 pt-10 pb-12 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl leading-[1.1] font-black tracking-tight text-green-950 sm:text-6xl">
          {t.heroHeadline}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-700 sm:mt-5 sm:text-xl">
          {t.heroSubheadline}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:justify-center">
          <a
            href={telHref(CONTACT.phoneRaw)}
            className="flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-4 text-lg font-bold text-green-950 shadow-md transition-colors hover:bg-amber-400 active:bg-amber-600"
          >
            <Phone className="size-6 shrink-0" aria-hidden="true" />
            {t.callButton} · {CONTACT.phoneDisplay}
          </a>
          <a
            href={smsHref(CONTACT.phoneRaw)}
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-amber-500 bg-white px-6 py-4 text-lg font-bold text-amber-700 shadow-sm transition-colors hover:bg-amber-50 active:bg-amber-100"
          >
            <MessageCircle className="size-6 shrink-0" aria-hidden="true" />
            {t.textButton}
          </a>
        </div>
      </div>
    </section>
  );
}

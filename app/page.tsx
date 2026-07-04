"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/config/site.config";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Gallery } from "@/components/gallery";
import { About } from "@/components/about";
import { Footer } from "@/components/footer";

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <Header lang={lang} onChangeLang={setLang} />
      <main id="main-content" className="flex-1">
        <Hero lang={lang} />
        <Services lang={lang} />
        <Gallery lang={lang} />
        <About lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}

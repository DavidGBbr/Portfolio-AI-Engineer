import React from "react";
import FadeIn from "./FadeIn";
import { useLanguage } from "@/i18n/LanguageContext";

const About = () => {
  const { t } = useLanguage();

  const highlights = [
    {
      label: t.about.experience,
      value: `+${new Date().getFullYear() - 2021} ${t.hero.yearsExp}`,
    },
    { label: t.about.focus, value: t.about.focusValue },
    { label: t.about.mainStack, value: t.about.mainStackValue },
  ];

  return (
    <section id="sobre" className="w-full py-24 md:py-28 scroll-mt-20">
      <div className="max-w-screen-lg mx-auto px-4">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {t.about.title}
            <span className="block w-14 h-0.5 bg-accent mt-4 rounded-full" />
          </h2>
        </FadeIn>

        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {highlights.map((item, i) => (
            <FadeIn key={item.label} delay={0.1 * (i + 1)}>
              <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/50">
                <p className="text-xs text-neutral-500 uppercase tracking-wider">
                  {item.label}
                </p>
                <p className="text-lg font-semibold mt-2 text-accent">
                  {item.value}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <p className="text-neutral-400 text-lg leading-relaxed mt-10 max-w-3xl">
            {t.about.description1}
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          <p className="text-neutral-400 text-lg leading-relaxed mt-5 max-w-3xl">
            {t.about.description2}
          </p>
        </FadeIn>
      </div>
    </section>
  );
};

export default About;

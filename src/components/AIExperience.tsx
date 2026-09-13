import React from "react";
import FadeIn from "./FadeIn";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  HiOutlineCpuChip,
  HiOutlineCircleStack,
  HiOutlineCog6Tooth,
} from "react-icons/hi2";

const AIExperience = () => {
  const { t } = useLanguage();

  const applications = [
    {
      icon: HiOutlineCpuChip,
      title: t.aiExperience.app1.title,
      description: t.aiExperience.app1.description,
    },
    {
      icon: HiOutlineCircleStack,
      title: t.aiExperience.app2.title,
      description: t.aiExperience.app2.description,
    },
    {
      icon: HiOutlineCog6Tooth,
      title: t.aiExperience.app3.title,
      description: t.aiExperience.app3.description,
    },
  ];

  return (
    <section id="ia" className="w-full py-24 md:py-28 scroll-mt-20">
      <div className="max-w-screen-lg mx-auto px-4">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {t.aiExperience.title}
            <span className="block w-14 h-0.5 bg-accent mt-4 rounded-full" />
          </h2>
          <p className="text-neutral-400 mt-5 max-w-2xl leading-relaxed">
            {t.aiExperience.subtitle}
          </p>
        </FadeIn>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <FadeIn delay={0.1}>
            <div className="p-6 rounded-xl border border-neutral-800 bg-neutral-900/50 h-full">
              <h3 className="text-sm text-neutral-500 uppercase tracking-wider mb-4">
                {t.aiExperience.tools}
              </h3>
              <div className="flex flex-wrap gap-2">
                {t.aiExperience.toolItems.map((tool) => (
                  <span
                    key={tool}
                    className="text-sm px-3 py-1.5 rounded-lg bg-accent/10 text-accent border border-accent/20"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="p-6 rounded-xl border border-neutral-800 bg-neutral-900/50 h-full">
              <h3 className="text-sm text-neutral-500 uppercase tracking-wider mb-4">
                {t.aiExperience.concepts}
              </h3>
              <ul className="space-y-2.5">
                {t.aiExperience.conceptItems.map((concept) => (
                  <li
                    key={concept}
                    className="flex items-center gap-2 text-sm text-neutral-300"
                  >
                    <span className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0" />
                    {concept}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>

        <div className="mt-8">
          <FadeIn delay={0.3}>
            <h3 className="text-sm text-neutral-500 uppercase tracking-wider mb-4">
              {t.aiExperience.applications}
            </h3>
          </FadeIn>
          <div className="grid sm:grid-cols-3 gap-4">
            {applications.map((app, i) => (
              <FadeIn key={app.title} delay={0.3 + 0.1 * (i + 1)}>
                <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/50 hover:border-neutral-700 transition-colors duration-200 h-full">
                  <app.icon className="w-8 h-8 text-accent mb-3" />
                  <h4 className="font-semibold text-white mb-2">{app.title}</h4>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {app.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIExperience;
